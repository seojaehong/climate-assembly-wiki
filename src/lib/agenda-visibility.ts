/**
 * 초기 의제 해설 초안 15건(content/ko/agenda/*.md)의 공개 여부.
 *
 * 2026-12-03 내림 — 사이트 개설 때 가안으로 넣은 뒤 실제 회의 진행이 반영되지 않았다.
 * false 이면 /[lang]/agenda/[slug]/ 페이지를 만들지 않고(404),
 * 홈 「주요 의제」 격자와 의제 자료실의 초안 카드 묶음을 숨긴다.
 * 원천 기반 자료(agenda-source)는 이 값과 무관하게 그대로 둔다.
 * 내용을 실제 회의 결과로 고친 뒤 true 로 바꾸면 다시 열린다.
 */
export const AGENDA_DRAFTS_PUBLIC = false;
