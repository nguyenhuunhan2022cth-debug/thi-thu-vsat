/* Seekable original-quality video. Each network part stays small; the full file is never assembled in memory. */
'use strict';
const VIDEO_PART_BYTES = 32 * 1024 * 1024;
const videoManifests = new Map();
function videoRange(header, size) {
  if (!header) return { start: 0, end: size - 1, partial: false };
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  let start, end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix); end = size - 1;
  } else {
    start = Number(match[1]); end = match[2] ? Number(match[2]) : size - 1;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= size || end < start) return null;
    end = Math.min(end, size - 1);
  }
  return { start, end, partial: true };
}
function validateVideoManifest(data, id) {
  if (!data || data.version !== 1 || data.id !== id || !Number.isSafeInteger(data.size) || data.size <= 0 ||
      data.chunkSize !== VIDEO_PART_BYTES || !['video/mp4', 'video/webm'].includes(data.type) ||
      !Array.isArray(data.chunks) || data.chunks.length !== Math.ceil(data.size / data.chunkSize)) throw Error('invalid-manifest');
  let total = 0;
  for (let i = 0; i < data.chunks.length; i++) {
    const part = data.chunks[i];
    const expected = i === data.chunks.length - 1 ? data.size - total : data.chunkSize;
    if (!part || !/^part-\d{6,}\.bin$/.test(part.src) || part.src !== 'part-' + String(i).padStart(6, '0') + '.bin' || part.size !== expected) throw Error('invalid-part');
    total += part.size;
  }
  if (total !== data.size) throw Error('invalid-size');
  return data;
}
async function serveVideoStream(request, fetcher = fetch) {
  const mediaURL = new URL(request.url);
  const match = /\/videos\/([a-f0-9-]{36})\/stream\.(mp4|webm)$/.exec(mediaURL.pathname);
  if (!match) return new Response('Not found', { status: 404 });
  const manifestURL = new URL('manifest.json', mediaURL).href;
  let manifest = videoManifests.get(manifestURL);
  if (!manifest) {
    const result = await fetcher(manifestURL, { cache: 'no-store', signal: request.signal, mode: 'cors', credentials: 'omit' });
    if (!result.ok) return new Response('Video is not published yet', { status: 503 });
    manifest = validateVideoManifest(await result.json(), match[1]);
    videoManifests.set(manifestURL, manifest);
    if (videoManifests.size > 20) videoManifests.delete(videoManifests.keys().next().value);
  }
  const range = videoRange(request.headers.get('Range'), manifest.size);
  const headers = { 'Content-Type': manifest.type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' };
  if (!range) return new Response(null, { status: 416, headers: { ...headers, 'Content-Range': 'bytes */' + manifest.size } });
  const length = range.end - range.start + 1;
  headers['Content-Length'] = String(length);
  if (range.partial) headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + manifest.size;
  if (request.method === 'HEAD') return new Response(null, { status: range.partial ? 206 : 200, headers });
  const abort = new AbortController();
  const signal = AbortSignal.any([request.signal, abort.signal]);
  async function* parts() {
    const first = Math.floor(range.start / manifest.chunkSize), last = Math.floor(range.end / manifest.chunkSize);
    for (let i = first; i <= last; i++) {
      const part = manifest.chunks[i], offset = i * manifest.chunkSize;
      const from = Math.max(0, range.start - offset), to = Math.min(part.size - 1, range.end - offset);
      const partURL = new URL(part.src, manifestURL).href;
      let result = await fetcher(partURL, { headers: { Range: 'bytes=' + from + '-' + to }, mode: 'cors', credentials: 'omit', signal });
      // Cross-origin hosts can honor Range without exposing Content-Range to the browser.
      // A full bounded part lets us preserve exact seek offsets without trusting hidden headers.
      if (result.status === 206 && !result.headers.get('Content-Range')) {
        await result.body?.cancel().catch(() => {});
        result = await fetcher(partURL, { mode: 'cors', credentials: 'omit', signal });
        if (result.status !== 200) throw Error('invalid-part-status');
      }
      if (!result.ok || !result.body) throw Error('video-part-unavailable');
      let skip = from, left = to - from + 1;
      if (result.status === 206) {
        if (result.headers.get('Content-Range') !== 'bytes ' + from + '-' + to + '/' + part.size) throw Error('invalid-part-range');
        skip = 0;
      } else if (result.status !== 200) throw Error('invalid-part-status');
      const reader = result.body.getReader();
      try {
        while (left > 0) {
          const { value, done } = await reader.read();
          if (done) throw Error('incomplete-video-part');
          if (skip >= value.byteLength) { skip -= value.byteLength; continue; }
          const take = Math.min(left, value.byteLength - skip);
          yield value.subarray(skip, skip + take);
          left -= take; skip = 0;
        }
      } finally { await reader.cancel().catch(() => {}); }
    }
  }
  const source = parts();
  const body = new ReadableStream({
    async pull(controller) {
      try { const next = await source.next(); if (next.done) controller.close(); else controller.enqueue(next.value); }
      catch (error) { abort.abort(); controller.error(error); }
    },
    async cancel() { abort.abort(); await source.return(); },
  });
  return new Response(body, { status: range.partial ? 206 : 200, headers });
}
if (typeof self !== 'undefined' && self.addEventListener) {
  self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
  self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
  self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    if (!['GET','HEAD'].includes(event.request.method) ||
        !['https://nguyenhuunhan2009.github.io', self.location.origin].includes(url.origin) ||
        !/\/videos\/[a-f0-9-]{36}\/stream\.(mp4|webm)$/.test(url.pathname)) return;
    event.respondWith(serveVideoStream(event.request).catch(() => new Response('Video is temporarily unavailable', { status: 503 })));
  });
}
if (typeof module !== 'undefined') module.exports = { videoRange, validateVideoManifest, serveVideoStream, VIDEO_PART_BYTES, clearManifestCache: () => videoManifests.clear() };
