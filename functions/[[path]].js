// 🔴 전면 404 (2026-12-03, 재홍님 지시 「사이트 배포 중지해주고 링크는 404 처리」)
//
// 왜 _redirects 로는 안 됐나 — Cloudflare Pages 의 `_redirects` 는 **정적 파일이 있으면
// 가로채지 않는다.** 그래서 `/*  /404.html  404` 를 맨 위에 둬도 `/ko` 처럼 실제로 빌드된
// 경로는 그대로 200 이 나왔다(2026-12-03 실측 — 없는 경로만 404 로 바뀌었다).
// Pages **Functions** 는 정적 자산보다 먼저 돌기 때문에 여기서 막아야 전부 404 가 된다.
//
// 되돌리려면 **이 파일 하나만 지우면 된다.** 콘텐츠·라우트는 아무것도 건드리지 않았다.
// ⚠ 배포 자체를 멈추는 것은 Cloudflare 대시보드 설정이다
//    (Workers & Pages → climate-assembly-wiki → Settings → Builds & deployments / Custom domains).
export async function onRequest(context) {
  const body = await context.env?.ASSETS?.fetch?.(new URL('/404.html', context.request.url))
    .then((r) => r.text())
    .catch(() => null);
  return new Response(body ?? '페이지를 찾을 수 없습니다.', {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
