// 시안 B(/b · 컨셉추얼 「한 권의 책」) 전용 문구 — A 와 같은 값은 data/landing.ts 를 참조하고, B 에만 있는 글만 여기 둔다.
// 정본: W5 B `_workspace/drafts/ux-copy-landing-b-20261118.md` 13장 (B5-xx 번호)
import { COMMON, HERO, PERSONA, PROBLEM, SOLUTION, VALUE, CLOSING } from "./landing";

export const B_COVER = {
  kicker: COMMON.slogan, // 표지 머리말 = 슬로건
  title: HERO.title,
  accent: "있던가", // B5-03 명조 + 형광
  vol: "Vol.01", // B5-05 · B2-59 표지 아래 줄 오른쪽 + 장서표 왼쪽 아래 (둘 다 aria-hidden)
  open: "표지 넘기기", // B5-08 · B2-63 표지 버튼 이름
  hint: "눌러서 표지를 넘겨 보세요", // B2-50 닫힘 안내 (안내 한 자리 · aria-hidden · 움직임 줄이기면 숨김)
  seal: "내 책", // ST-1 · B2-60 표지에서 빠지고 장서표 도장 자리로 (aria-hidden)
  isbn: "ISBN", // ST-4 (숫자 없음) 장서인 (세로 두 줄 · 서비스 상태 이름)
};

export const B_TOC = {
  label: "차례", // B5-20 · B2-51 nav aria-label + 보이는 명조 제목(aria-hidden)
  hint: "장 이름이나 책등을 누르면 그 장으로 가요", // B2-55 펼침 안내 (닫힘 안내와 같은 자리 · aria-hidden)
  plateMark: "장서표", // B2-57 (aria-hidden)
  plateOwner: "이 책의 주인", // B5-25 · B2-58 (이름 칸은 비워 둠 · aria-hidden)
  // 차례 행 = `${no}장` + " " + short (B2-52 · 53) · 쪽 번호 = B_CH[i].page 숫자만 (B2-54 · aria-hidden) · 책등 = 번호 + 세로 이름 (B2-56 · aria-hidden · tabIndex -1)
  // 장 이름 2자 — 책등 · 머리 띠 공통 (B5 2장 추천안)
  chapters: [
    { id: "ch-1", no: 1, short: "문제", spine: "spine-6" },
    { id: "ch-2", no: 2, short: "사람", spine: "spine-4" },
    { id: "ch-3", no: 3, short: "해결", spine: "spine-5" },
    { id: "ch-4", no: 4, short: "가치", spine: "spine-3" },
  ],
};

export const B_MARK = (no: number) => `${no}장 · ${B_TOC.chapters[no - 1].short}`;
// 장 머리 띠 — 「n장 · 」은 화면 읽기에서 숨기고 장 이름만 읽힘 (W9 문구 B #8 · 속표지 제목의 「n장, 」과 겹치지 않게)
export const B_MARK_LEAD = (no: number) => `${no}장 · `;
export const B_TOC_NO = (no: number) => `${no}장`; // 차례 행 앞 장 번호 (B2-52)
export const B_MARK_NAME = (no: number) => B_TOC.chapters[no - 1].short;
export const B_TOTAL = "4";
export const B_PAGE = (n: number) => `p. ${n}`; // B5-32 (aria-hidden)
export const B_CHAPTER_READ = (no: number) => `${no}장, `; // B5-31 속표지 제목 앞 화면 읽기 전용

export const B_CH = [
  { title: PROBLEM.title, accent: "많을수록", page: 1, sub: "같은 책, 빌린 책, 읽은 책의 이야기예요." as string | readonly string[] | undefined, kicker: undefined as string | undefined },
  { title: PERSONA.title, accent: "닮은", page: 3, sub: PERSONA.virtual, kicker: undefined },
  { title: SOLUTION.title, accent: "주머니", page: 5, sub: SOLUTION.summary, kicker: SOLUTION.kicker },
  { title: VALUE.title, accent: "기록", page: 15, sub: "한 번 스캔해 두면 달라지는 세 가지예요.", kicker: undefined },
];

export const B_PROBLEM = {
  rowLabel: (no: string) => `문제 ${no}`,
  closingAccent: "흐려져요", // B5-44
  returned: "반납", // ST-3 (날짜 없음)
  alts: [
    "나란히 놓인 똑같은 빨간 책 두 권과 두 번 샀다는 도장", // B5-56
    PROBLEM.items[1].alt, // W9 UX #4 — 「반납」 도장 뺌
    PROBLEM.items[2].alt, // B5-58
  ],
  // B2-65 1장 끝 그림(두 겹) — 아래 겹에만 alt · 위 겹 · 덮개 판은 빈 값 / aria-hidden
  endArtAlt: "왼쪽 책들은 색과 이름표가 또렷하고, 오른쪽으로 갈수록 이름표가 빠지며 옅어지는 2단 책장",
};

export const B_PERSONA = {
  head: (chip: string) => `${chip} · ${PERSONA.virtualBadge}`, // B5-61
};

export const B_SOLUTION = {
  runningHead: "내 서재 Vol.01", // B5-70
  stepOf: (n: number) => `단계 ${n} / 4`, // B5-73 · B2-13 360 ~ 1023 고정 무대 · 흐르는 쪽만 (1024+ 고정 무대는 단계 목록이 대신) (aria-hidden)
  pages: [
    [6, 7],
    [8, 9],
    [10, 11],
    [12, 13],
  ], // B5-74
  // 삭제: chips (B2-15) — 1024+ 단계 목록은 SOLUTION.steps[i].title (B2-10 · 11)
  chipsLabel: "단계 바로 가기", // B5-77 · B2-12 단계 목록 nav 이름
  ownLabel: SOLUTION.ownTabsLabel, // B5-79 · B2-20 탭 목록 aria-label 「소유 상태」
  // 삭제: own — 탭 이름은 SOLUTION.ownTabs[i].label (B2-21)
  ownHint: "누르면 휴대폰 화면이 바뀌어요", // B2-22 탭 아래 안내 · 읽힘
  ownAlts: SOLUTION.ownTabs.map((t) => t.alt), // B2-23 ~ 25 — 원본은 landing.ts SOLUTION.ownTabs (한 곳)
  webcam: {
    note: "노트북 웹캠으로도 스캔해요", // B5-86
    alt: "넓은 화면에서 왼쪽 메뉴의 등록을 연 바코드 스캔 창과 ISBN 직접 입력 버튼", // B5-88
  },
  // r3 — ③-2 장면 4 돋보기 쪽지 (고정 무대 · 쪽지 전체 aria-hidden — 뜻은 장면 4 대체 텍스트 B3-44)
  zoom: {
    crop: "zoom-oneliner",
    tag: "나만 보는 한 줄 평", // B3-55 쪽지 꼬리표
    alt: "", // B3-56
  },
  // r3 — 흐르는 쪽(짧은 화면) 덧붙임 2 · 웹캠 그림과 같은 틀(figure + figcaption + 「예시 화면」)
  addenda: {
    oneliner: {
      crop: "zoom-oneliner", // 2번 쪽 — 쪽지만(휴대폰 없음)
      note: "스캔하면 내 한 줄 평도 다시 보여요", // B3-57
      alt: "「마음의 지도」 내 책 · 읽음 · 좋아요 아래 내 한 줄 평 「나를 돌아보게 만든 문장이 많았다」⁠를 크게 보인 부분", // B3-58
    },
    record: {
      crop: "flow-return-record", // 3번 쪽 — 반쪽 휴대폰
      note: "반납하며 평가와 한 줄 평도 남겨요", // B3-59
      alt: "반납을 마친 뒤 「어떤 책이었나요?」⁠에 좋아요를 고르고 한 줄 평 「다음 권도 사서 읽고 싶다」⁠를 적은 화면 윗부분 — 건너뛰어도 된다는 안내", // B3-60
    },
  },
  // 노선도 (W5 r2 B2-30 ~ 40 · 설계 r2 6장) — 지도 · 범례는 aria-hidden, 화면 읽기는 srList
  metro: {
    mark: "노선도", // B2-30 → `${mark} · ${B_PAGE(page)}` 「노선도 · p. 14」
    page: 14,
    title: "소유와 독서, 따로 가는 길", // B2-31
    sub: "다 읽고 반납한 빌린 책은 내 책으로 갈아타요.", // B2-31
    legend: {
      // B3-64 노선 범례 = 노선 색 띠 + 이름 (서비스 순서 내 책 · 빌린 책 · 사고 싶은 책 · 배지 없음) · B2-34 기호 범례
      lines: ["own", "borrowed", "wish"] as const,
      symbols: [
        { kind: "state", label: "상태" },
        { kind: "act", label: "행동" },
        { kind: "transfer", label: "환승" },
        { kind: "end", label: "종점" },
      ] as const,
    },
    lines: {
      own: { name: "내 책", stations: ["읽기 전", "읽는 중", "읽음"], transfer: "없지만 읽음" }, // 본선 · B2-35 · 배지 삭제 (B3-09)
      borrowed: {
        name: "빌린 책",
        state: "대여중",
        acts: ["반납하기", "다 읽으셨나요?", "읽었어요"], // B2-36 · 「읽었어요」 → 환승
        branch: { act: "안 읽었어요", end: "기록에서 지워져요", endLines: ["기록에서", "지워져요"] }, // B2-36 · 38 (360은 두 줄)
      },
      wish: { name: "사고 싶은 책", tag: "정가 합계", join: "직접 내 책으로" }, // B3-08 · B2-39a 역 이름 비움 · 39b · 39c 「읽기 전」 합류 (W1 6장 서비스 확인)
    },
    transferNote: "환승", // B2-37
    srList: [
      "내 책은 읽기 전, 읽는 중, 읽음, 없지만 읽음으로 기록해요.",
      "빌린 책은 대여중으로 기록하고, 「반납하기」를 누르면 「다 읽으셨나요?」를 물어요.",
      "「읽었어요」를 고르면 내 책 · 없지만 읽음으로 남아요. 이어서 평가와 한 줄 평도 남길 수 있고, 건너뛰어도 돼요.", // B3-66
      "「안 읽었어요」를 고르면 기록에서 지워져요.",
      "사고 싶은 책은 독서 상태 없이 모아 두고 정가 합계를 봐요. 산 뒤에는 직접 내 책으로 바꿔 읽기 전부터 기록해요.", // B3-67
    ], // B2-40
  },
  difference: SOLUTION.difference,
  differenceAccent: "지금 내 책장", // B5-45
};

export const B_VALUE = {
  // B5-102 — 「서재 영수증」 대신 「기능 확인표」(금액 · 무료 연상 방지 · 각성 님 확정 2026-11-19)
  checklist: {
    title: "Bookself · 기능 확인표",
    sub: "서비스에 있는 기능만 적었어요", // B5-103
    // r3 B3-87 — 3장 4단계와 같은 번호 · 이름 4묶음 · 15줄 (PRD 8장 사실 확인 목록 · 1024+ 2 × 2)
    groups: [
      { no: 1, name: "등록", lines: ["바코드 스캔 · ISBN 직접 입력", "노트북 웹캠 스캔", "연속 스캔 후 일괄 등록과 되돌리기"] },
      { no: 2, name: "확인", lines: ["서재에 있는 책 · 없는 책 검색", "검색 · 스캔할 때 다시 보이는 내 한 줄 평"] },
      {
        no: 3,
        name: "따로 기록",
        lines: [
          "내 책 · 빌린 책 · 사고 싶은 책",
          "읽기 전 · 읽는 중 · 읽음 · 없지만 읽음",
          "대여중과 반납 · 반납하며 평가와 한 줄 평 남기기",
          "좋아요 · 어려워요 · 싫어요 평가",
          "종이책 · eBook",
          "책마다 메모 · 챕터 · 쪽수 · 나만 보기",
        ],
      },
      { no: 4, name: "모아 보기", lines: ["지금 읽는 중 모아 보기", "연도별 책장과 소장 책 정가 합계⁠(내 책만)", "메모 모아 보기와 메모 찾기", "사고 싶은 책 정가 합계 · 예스24 구매 링크"] },
    ],
  },
};

export const B_CLOSING = {
  title: CLOSING.title,
  accent: "세 권만", // B5-46
  colophon: "판권",
  rows: [
    { label: "책 이름", value: "내 서재 Vol.01" },
    { label: "펴낸 곳", value: COMMON.brand },
    { label: "주소", value: COMMON.domain },
  ],
  toCover: "표지로", // B5-119 · 떠 있는 맨 위로 버튼도 같은 이름 (W9 문구 B #14)
};

export const B_META = {
  title: "Bookself — 그 책, 집에 있던가?",
};
