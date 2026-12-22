// Đọc bản GitHub Pages mới nhất mà không chuyển hướng người nhận sang GitHub.
const source = 'https://cuongdao160507.github.io/ChucMungDamCuoi/';
const files = new Set(['/', '/index.html', '/style.css', '/card.js']);
const assets = /^\/assets\/(?:fonts\/)?[a-zA-Z0-9_-]+\.(?:jpg|png|webp|svg|mp3|woff2|txt)$/;

export default {
  async fetch(request) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    let { pathname } = new URL(request.url);
    if (pathname === '/favicon.ico') pathname = '/assets/heart.svg';
    if (!files.has(pathname) && !assets.test(pathname)) {
      return new Response(null, { status: 404 });
    }

    // Chỉ chuyển tiếp phạm vi byte để điện thoại phát và tua bản piano.
    const headers = new Headers();
    const range = request.headers.get('Range');
    if (range && pathname.endsWith('.mp3')) headers.set('Range', range);
    const upstream = await fetch(source + pathname.slice(1), {
      method: request.method,
      headers,
      redirect: 'manual',
    });
    if (!upstream.ok) {
      return new Response(null, { status: upstream.status === 404 ? 404 : 502 });
    }

    const result = new Headers();
    for (const name of ['Content-Type', 'Content-Length', 'Accept-Ranges', 'Content-Range', 'ETag', 'Last-Modified', 'Cache-Control']) {
      if (upstream.headers.has(name)) result.set(name, upstream.headers.get(name));
    }
    return new Response(upstream.body, { status: upstream.status, headers: result });
  },
};
