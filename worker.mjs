// Chuyển các liên kết Workers đã gửi trước đây sang địa chỉ chính của thiệp.
const destination = 'https://loi-chuc-vu-quy.pages.dev/';
const files = new Set(['/', '/index.html', '/style.css', '/card.js']);
const assets = /^\/assets\/(?:fonts\/)?[a-zA-Z0-9_-]+\.(?:jpg|png|webp|svg|mp3|woff2|txt)$/;

export default {
  fetch(request) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    let { pathname } = new URL(request.url);
    if (pathname === '/favicon.ico') pathname = '/assets/heart.svg';
    if (pathname === '/index.html') pathname = '/';
    if (!files.has(pathname) && !assets.test(pathname)) {
      return new Response(null, { status: 404 });
    }

    return Response.redirect(destination + pathname.slice(1), 302);
  },
};
