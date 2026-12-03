// Temporary Cloudflare Pages shutdown. Remove this file only after approval to reopen.
const message = "페이지를 찾을 수 없습니다.\n";
const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export default {
  fetch(request) {
    return new Response(request.method === "HEAD" ? null : message, {
      status: 404,
      headers,
    });
  },
};
