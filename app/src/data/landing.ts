// 랜딩 데이터 단일 원본 — 문구 정본(W5 v1 ~ v3 확정안 · _workspace/drafts/ux-copy-landing-*.md). 줄 배열은 뜻 단위 · 3판 크기(명세 3판) 기준.

export const SERVICE_URL = "https://bookself-prototype.vercel.app";

export const LINKS = {
  start: SERVICE_URL,
  terms: `${SERVICE_URL}/legal?tab=terms`, // r3 F3 — 서비스 약관 탭 (W2 r3 1-8 · PRD 8장)
  privacy: `${SERVICE_URL}/legal?tab=privacy`, // r3 F3 — 서비스 개인정보 탭
  feedback: `${SERVICE_URL}/feedback`, // (가) T04
};

export const COMMON = {
  brand: "Bookself", // C-01
  skip: "본문으로 건너뛰기", // C-03
  toTop: "맨 위로", // 맨 위로 버튼 화면 읽기 이름 (각성 님 2026-11-18)
  kakao: "카카오로 바로 시작", // C-40
  kakaoBusy: "Bookself로 이동하고 있어요", // C-43
  example: "예시 화면", // L1-11 · L2-31 · L3-05 · L4-23
  exampleNote: "앱 화면은 예시예요. 책 제목 · 금액 · 한 줄 평 · 메모 글은 실제와 관계없어요.", // B3-61 (r3 · 한 줄 평 · 메모 글도 예시)
  footerNav: "서비스 안내", // C-50
  footer: [
    // W4 Q8 — 서비스 화면 이름과 같게 (링크 이름 = 도착지 이름)
    { label: "이용약관", href: LINKS.terms },
    { label: "개인정보 처리방침", href: LINKS.privacy },
    { label: "의견 남기기", href: LINKS.feedback },
  ],
  domain: "bookself-prototype.vercel.app", // C-56
  copyright: "© 2026 Bookself", // C-57 (가) T05
  slogan: "책장을 넘어, 나만의 기록", // L4-43
};

export const CHAPTER_TOTAL = "04"; // W5 v2 — 「01 / 04」는 숨김 · 장 이름 하나만 읽힘 (W9 문구 v2 #1)

export const CHAPTERS = [
  { no: "01", name: "배경 및 문제정의" }, // C-20
  { no: "02", name: "페르소나" }, // C-21
  { no: "03", name: "솔루션" }, // C-22
  { no: "04", name: "기대효과 및 가치" }, // C-23
] as const;

export const HERO = {
  title: ["그 책,", "집에 있던가?"], // L1-01 — 둘째 줄 초록
  slogan: "책장을 넘어, 나만의 기록", // L1-02
  cue: "아래로 내려 보세요", // L1-05 (화면 높이 ≥ 700)
  stageAlt: "", // W9 문구 1차 2 — 큰 문장이 뜻을 맡음 (C-70)
};

export const PROBLEM = {
  title: ["책이 많을수록", "생기는 일"], // L1-21
  listLabel: "책이 많을수록 생기는 일 세 가지", // L1-22
  thoughtLead: "속마음:", // L1-38
  rowLabel: "문제", // W5 v2 V2-10 (라벨 줄 aria-hidden)
  backgroundLabel: "배경", // W5 v2 V2-13 (읽힘)
  items: [
    { no: "01", thought: "결국 또 샀다", title: ["같은 책을 또 사요"], desc: "집에 있는지 몰라서 서점에서 한 번 더 사게 돼요.", img: "problem-1-double", alt: "나란히 놓인 똑같은 빨간 책 두 권" },
    { no: "02", thought: "빌렸던 책, 다 읽었나?", title: ["빌린 책은 반납하면", "기억에서도 사라져요"], desc: "내 책과 섞여 있다가 도서관으로 돌아가면, 읽었는지도 금세 잊어요.", img: "problem-2-lent", alt: "점선을 따라 날아가는 책과 책장에 남은 빈자리" },
    { no: "03", thought: "그 문장, 어디 적었지?", title: ["읽은 기록이", "남지 않아요"], desc: "적어 둔 문장도 메모장 · 엑셀 · 사진첩에 흩어져 있어요.", img: "problem-3-scattered", alt: "가운데 물음표를 두고 사방으로 흩어진 메모지 · 표 · 사진 조각" }, // B3-14 ~ 18 (r3)
  ],
  closing: ["책장은 늘어나는데", "기록은 흐려져요"], // C-30
  background: ["독서 앱은 대부분", "읽은 책을 기록해요.", "그래서 지금 내\u00A0책장에", "무엇이 있는지는 알기 어려워요."], // L1-40 — 3판: 한 문단으로 이어 씀(W5 v3)
};

export type PersonaId = "jimin" | "hyunwoo" | "sua";
export const PERSONA = {
  title: ["이 중에 나와 닮은", "사람이 있나요?"], // L2-02 — W5 v2 2줄 균형안
  virtual: "세 사람 모두 가상의 인물이에요.", // L2-03
  virtualBadge: "가상의 인물",
  chipsLabel: "나와 닮은 사람 고르기", // L2-04
  pain: "불편", // L2-14
  want: "원하는 것", // L2-16
  link: "솔루션에서 보기", // L2-18
  people: [
    {
      id: "jimin" as PersonaId,
      chip: "수집형 독자",
      name: "서점 앞의 지민",
      intro: "30대 직장인 · 집에 책 400권 · 주말마다 서점",
      thought: "이 책… 집에 있었나?",
      pain: "같은 책을 두 번 샀어요. 목록을 엑셀에 적다가 그만뒀어요.",
      want: "서점에서 바로 확인하고, 책장은 스캔으로 정리하고 싶어요.",
      linkHint: "1단계 · 바코드를 비추면 끝", // W5 v2 V2-70
      target: "solution-1",
      img: "persona-1-collector",
      imgAlt: "책이 빽빽한 책장에서 반쯤 빠진 빨간 책과 물음표",
    },
    {
      id: "hyunwoo" as PersonaId,
      chip: "대여형 독자",
      name: "도서관 단골 현우",
      intro: "20대 대학원생 · 한 달에 도서관 책 6~8권",
      thought: "이거 반납했나? 읽긴 했나?",
      pain: "빌린 책과 내 책이 섞여서 기록이 자꾸 끊겨요.",
      want: "대여중인 책도, 읽고 반납한 책도 한곳에 남기고 싶어요.",
      linkHint: "3단계 · 빌린 책을 따로", // W5 v2 V2-71
      target: "solution-3-borrowed",
      img: "persona-2-borrower",
      imgAlt: "청구기호 띠를 붙인 도서관 책 더미 사이에 섞인 띠 없는 내 책 두 권과, 초록 버튼에 체크한 반납 질문 카드", // B3-23
    },
    {
      id: "sua" as PersonaId,
      chip: "계획형 독자",
      name: "장바구니의 수아",
      intro: "30대 · 사고 싶은 책은 캡처로 모아 둠",
      thought: "사고 싶은 책 다 합치면 얼마지?",
      pain: "캡처가 사진첩에 흩어져서 다시 찾지 못해요.",
      want: "사고 싶은 책을 모아 두고 합계 금액을 보고 싶어요.", // B3-01 · 20
      linkHint: "3단계 · 사고 싶은 책을 따로", // B3-02 · 21 — 도착 ③-3 사고 싶은 책 탭(정가 합계)
      target: "solution-3-wish",
      img: "persona-3-planner",
      imgAlt: "겹쳐 놓인 휴대폰 캡처 세 장과 합계 표",
    },
  ],
};

export type OwnTab = "own" | "borrowed" | "wish";
export const SOLUTION = {
  kicker: "그래서 만들었어요", // L3-02
  title: ["내 책장을", "주머니에"], // C-32 (영상 자막 #7) — 360에서 디스플레이 크기로 들어가는 짧은 문장 (W8 맞춤)
  summary: ["스캔 한 번으로 등록하고,", "소유와 독서를 따로 기록해요."], // L3-03 (PRD ③ 한 줄 요약) — 큰 문장 아래 보조 줄
  stepsLabel: "Bookself를 쓰는 네 단계", // L3-04
  stepRead: (n: number) => `${n}단계, `, // W5 v2 V2-42 — 단계 제목 앞 화면 읽기 전용
  steps: [
    { title: ["바코드를 비추면 끝"], desc: "책 뒷면 바코드를 스캔하면 도서 정보가 자동으로 채워져요. 책장 앞에서 연속으로 스캔해 여러 권을 한 번에 등록할 수도 있어요." },
    { title: ["서점에서 바로 확인"], desc: "제목을 검색하면 「서재에 있는 책」⁠과 「서재에 없는 책」⁠으로 나눠 보여 줘요. 다 읽은 책이면 내가 남긴 한 줄 평도 함께 보여요." }, // B3-31
    { title: ["내 책 · 빌린 책 ·", "사고 싶은 책을 따로"], desc: "소유와 독서 상태를 따로 기록해요. 빌린 책은 반납할 때 「다 읽으셨나요?」⁠만 답하면 기록이 남고, 평가와 한 줄 평도 남길 수 있어요." }, // B3-03 · 32
    { title: ["쌓이는 나만의 책장"], desc: "연도별로 등록한 책과 소장 책 정가 합계를 책장 모양으로 돌아봐요. 메모도 히스토리에서 모아 보고 찾을 수 있어요." }, // B3-33
  ],
  // 14장면 — W5 r3 14-1 · W2 r3 1-4-1 (단계 1: 스캔 · 첫 등록 · 일괄 상태 / 2: 검색 · 이미 서재에(한 줄 평) · 없는 책 등록 / 3: 관리 창 · 내 책 · 빌린 책 · 반납 질문 · 기록 단계 · 사고 싶은 책 / 4: 히스토리 · 메모)
  // own = 소유 탭 목록 장면(alt 는 ownTabs[own].alt 한 곳) · overlay = 바코드 겹침 · zoom = 돋보기 쪽지 + 한 줄 평 띠
  scenes: [
    { step: 0, id: "solution-1", screen: "register--default", overlay: true, alt: "책 뒷면 바코드를 사각형 안에 맞추는 스캔 화면과 ISBN 직접 입력 버튼" }, // B3-40
    { step: 0, screen: "register--first-success", alt: "첫 책을 등록한 뒤 「서재의 첫 책이 생겼어요!」⁠가 뜬 완료 화면" }, // B3-41
    { step: 0, screen: "register--bulk-select--bulk-status-sheet", alt: "스캔한 세 권에 내 책 · 읽음, 내 책 · 읽기 전, 빌린 책 · 대여중, 사고 싶은 책 중 하나를 한 번에 정하는 창" }, // B3-42
    { step: 1, id: "solution-2", screen: "search--results", alt: "「고전」 검색 결과가 서재에 있는 책 3권과 서재에 없는 책 3권으로 나뉜 화면" }, // B3-43
    { step: 1, id: "solution-2-oneliner", screen: "register--already-registered", zoom: true, alt: "스캔한 책 「마음의 지도」⁠가 이미 서재에 있는 책으로 나오고, 내 책 · 읽음 · 좋아요와 나만 보는 내 한 줄 평 「나를 돌아보게 만든 문장이 많았다」⁠가 함께 보이는 화면" }, // B3-44
    { step: 1, screen: "search--results-not-owned--book-manage-sheet", alt: "서재에 없는 책을 내 책 · 빌린 책 · 사고 싶은 책 중 하나로 고르면 바로 등록되는 책 관리 창" }, // B3-45
    { step: 2, id: "solution-3", screen: "books--book-manage", alt: "내 책 · 읽는 중 · 종이책처럼 소유 상태와 독서 상태, 형식을 따로 고르는 책 관리 창" }, // B3-46
    { step: 2, own: 0, screen: "books--default" },
    { step: 2, own: 1, id: "solution-3-borrowed", screen: "books--borrowed-tab" },
    { step: 2, screen: "books--default--return-dialog", alt: "빌린 책을 반납할 때 「다 읽으셨나요?」⁠를 묻는 창 — 「읽었어요」⁠는 읽은 기록이 남고, 「안 읽었어요」⁠는 빌린 기록이 지워진다는 안내" }, // B3-49
    { step: 2, id: "solution-3-record", screen: "books--default--return-record-step-filled", alt: "반납을 마친 같은 창에서 「어떤 책이었나요?」⁠에 좋아요를 고르고 한 줄 평 「다음 권도 사서 읽고 싶다」⁠를 적은 화면 — 남기기 · 건너뛰기 버튼" }, // B3-50
    { step: 2, own: 2, id: "solution-3-wish", screen: "books--wish-tab" },
    { step: 3, id: "solution-4", screen: "history--default", alt: "총 등록 18권, 내 책만 더한 소장 책 정가 합계, 2025년 책장이 보이는 히스토리 화면" }, // B3-52
    { step: 3, id: "solution-4-memos", screen: "history--memos", alt: "히스토리에서 메모를 고른 화면 — 메모 찾기 칸 아래 2026년 11월 메모가 책마다 묶여 챕터와 함께 보이는 히스토리 메모 화면" }, // B3-53
  ] as { step: number; screen: string; alt?: string; id?: string; own?: number; overlay?: boolean; zoom?: boolean }[],
  ownTabs: [
    { id: "own" as OwnTab, label: "내 책", screen: "books--default", alt: "내 서재 18권 · 지금 읽는 중 10권 아래, 내 책 탭에서 읽기 전 · 읽는 중 · 읽음 · 없지만 읽음으로 걸러 보는 내 책 13권 목록 화면" }, // B3-47
    { id: "borrowed" as OwnTab, label: "빌린 책", screen: "books--borrowed-tab", alt: "빌린 책 탭에 대여중인 책 2권과 「다 읽고 반납하면 내 책에 남아요」 안내가 보이는 화면" }, // B3-48 (LS-01 직접 캡처 · 2권 · 안내 줄 확인)
    { id: "wish" as OwnTab, label: "사고 싶은 책", screen: "books--wish-tab", alt: "사고 싶은 책 탭에 정가 합계와 책 3권의 정가가 보이는 화면" }, // B3-04 · 51
  ],
  ownTabsLabel: "소유 상태",
  difference: { lines: ["다른 독서 앱이", "읽은 책을 기록한다면,", "Bookself는", "지금 내 책장을 기록해요"], wideJoin: [1, 3], strong: ["읽은 책", "지금 내 책장"] }, // L3-40 · 41 — 3판 모바일 4줄 · 1024+ 2줄 (W2 v3 C-3)
  video: {
    // r3 F4 · W4 Q2 — 새 영상(v3)이 나올 때까지 영상 블록을 그리지 않음(옛 v2 노출 안 함). v3 · 새 포스터를 public/assets/media 에 넣은 뒤 true
    show: true, // 영상 v3 (12-01 · W9 반영 끝) — 랜딩과 같이 배포
    src: "/assets/media/bookself-intro-60s-v3.mp4",
    poster: "/assets/media/poster-v3.webp",
    title: "60초로 보는 Bookself", // L3-50
    tag: "소개 영상", // W5 v2 V2-31 (aria-hidden)
    label: "Bookself 소개 영상, 60초", // L3-51
    soundOn: "소리 켜기", // L3-52
    soundOff: "소리 끄기", // L3-53
    play: "영상 재생", // W9 문구 2차 7 — ▶ 상태는 모두 같은 이름
    pause: "영상 일시정지",
    caption: "영상 속 앱 화면도 예시 화면이에요. 한 줄 평 · 메모 글도 예시예요.", // B3-71
    loading: "영상을 불러오고 있어요", // L3-58
    error: "영상을 재생하지 못했어요", // L3-59
    retry: "다시 시도", // L3-60
    replay: "영상 다시 보기", // W9 문구 1차 17
    transcriptOpen: "영상 내용 글로 보기", // L3-63
    transcript: [
      // B3-72 — 영상 v3 자막과 같은 문장 (16줄)
      "어? 이 책… 집에 있었나?",
      "결국 또 샀다",
      "빌렸던 책, 다 읽었나?",
      "그 문장, 어디 적었지?",
      "그래서 만들었어요",
      "내 책장을 주머니에",
      "바코드를 비추면 스캔 한 번으로 내 서재에",
      "서점에서 검색하면 이미 내 책인지, 내가 남긴 한 줄 평까지",
      "두 번 살 일 없이",
      "내 책 · 빌린 책 · 사고 싶은 책, 따로따로",
      "빌린 책은 반납할 때 다 읽었으면 한 줄 평도 남기고",
      "읽은 기록으로 남아요",
      "그 문장은 메모 찾기로 바로",
      "쌓이는 나만의 책장",
      "Bookself · 책장을 넘어, 나만의 기록",
      "오늘 책장 앞에서 세 권만 스캔해 보세요",
    ],
  },
};

export const VALUE = {
  title: ["돈과 시간은 아끼고,", "기록은 남겨요"], // L4-02
  listLabel: "Bookself로 얻는 세 가지", // L4-03
  items: [
    { word: "돈", title: "같은 책을 두 번 사지 않아요", desc: "서점에서 검색 한 번이면 이미 가진 책인지 알 수 있어요.", crop: "value-money", alt: "서재에 있는 책 3권 · 서재에 없는 책 3권으로 나뉜 검색 탭과 내 책으로 표시된 두 권" }, // B3-82
    { word: "시간", title: "정리는 스캔으로 끝나요", desc: "엑셀에 제목을 옮겨 적지 않아도 돼요.", crop: "value-time", alt: "「3권을 등록했어요!」⁠와 「서재에 모두 담았어요」⁠가 뜬 한 번에 등록 완료 화면" }, // B3-83
    { word: "기록", title: "읽은 만큼 쌓여요", desc: "메모와 한 줄 평이 흩어지지 않고 책마다 모여요. 빌렸다가 다 읽고 반납한 책도 「없지만 읽음」⁠으로 남아요.", crop: "value-record", alt: "히스토리의 메모 보기 — 메모 찾기 칸 아래 「밑줄 긋는 오후」⁠에 남긴 메모가 5장 · 1장 챕터와 함께 모인 화면" }, // B3-81 · 84
  ],
};

export const CLOSING = {
  title: ["오늘 책장 앞에서", "세 권만 스캔해 보세요"], // 3판: 모든 폭 2줄 (W2 v3 C-3) // L4-40
  trustLabel: "시작 전에 알아 둘 것", // L4-30
  trust: [
    { icon: "trust-kakao", text: "카카오 계정으로 바로 시작" },
    { icon: "trust-book", text: "책 정보는 카카오 · 예스24 기반" }, // B3-90 (r3)
    { icon: "trust-lock", text: "내 기록은 나만 볼 수 있어요" },
    { icon: "trust-delete", text: "회원탈퇴하면 기록이 모두 지워져요" },
  ],
};

export const shot = (name: string) => ({
  src: `/assets/screens/${name}@1x.webp`,
  srcSet: `/assets/screens/${name}@1x.webp 1x, /assets/screens/${name}@2x.webp 2x`,
});
export const crop = (name: string) => ({
  src: `/assets/crops/${name}@1x.webp`,
  srcSet: `/assets/crops/${name}@1x.webp 1x, /assets/crops/${name}@2x.webp 2x`,
});
export const illust = (name: string) => `/assets/illust/${name}.svg`;
export const icon = (name: string) => `/assets/illust/icons/${name}.svg`;
