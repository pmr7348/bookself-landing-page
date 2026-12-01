// 시안 B 그림 경로 — 소스 원본 assets/2d-claude/landing-b/ · 앱 사본 public/assets/illust-b/ (W4 B Q6 · B-S01 ~ S11)
const B = "/assets/illust-b";
export const ILLUST_B = {
  coverArt: `${B}/cover-art.svg`,
  cloth: `${B}/cover-cloth.svg`,
  endpaper: `${B}/endpaper.svg`,
  deskStack: `${B}/desk-stack.svg`,
  seal: `${B}/stickers/seal.svg`,
  // 히어로 r2 — 장서표 위 「찍힌 도장」(다이컷 없음) · 장서표 판(글자는 DOM) · 1장 끝 넓은 책장 두 겹(B-S13a · b · 767 이하 -m)
  sealStamp: `${B}/stickers/st-1-seal-stamp.svg`,
  bookplate: `${B}/bookplate.svg`,
  shelfFaded: `${B}/shelf-wide-faded.svg`,
  shelfFadedM: `${B}/shelf-wide-faded-m.svg`,
  shelfRecorded: `${B}/shelf-wide-recorded.svg`,
  shelfRecordedM: `${B}/shelf-wide-recorded-m.svg`,
  x2: `${B}/stickers/x2.svg`,
  returned: `${B}/stickers/returned.svg`,
  barcode: `${B}/stickers/barcode.svg`,
  virtual: `${B}/stickers/virtual.svg`,
  bookmark: `${B}/stickers/bookmark.svg`,
  // 장 머리 띠 책갈피 리본 — 다이컷 없는 아이콘 한 벌(W9 r2 #4 · 1 남색 · 2 먹 · 3 초록 · 4 주황). 앱은 모양(mask)으로 쓰고 색은 토큰(b.module.css .markRibbon) · 다이컷 스티커 st-8-bookmark-* 는 스티커 자리에서만
  ribbon: [`${B}/stickers/st-8-ribbon-navy.svg`, `${B}/stickers/st-8-ribbon-ink.svg`, `${B}/stickers/st-8-ribbon-green.svg`, `${B}/stickers/st-8-ribbon-orange.svg`],
  example: `${B}/stickers/example.svg`,
  persona: [`${B}/persona-1.svg`, `${B}/persona-2.svg`, `${B}/persona-3.svg`],
  receiptEdge: `${B}/receipt-edge.svg`,
  closingStill: `${B}/stage-closing-b.svg`,
};
