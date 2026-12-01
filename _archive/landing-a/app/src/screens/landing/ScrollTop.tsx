import { useEffect, useState } from "react";
import { ActionButton, Icon } from "@seed-design/react";
import { COMMON } from "../../data/landing";
import { GlyphArrowUp } from "../../lib/glyphs";
import { subscribe, useReducedMotion } from "../../lib/motion";
import s from "./landing.module.css";

/**
 * 맨 위로 — 오른쪽 아래 떠 있는 작은 아이콘 버튼 (각성 님 2026-11-18 요청).
 * SEED ActionButton neutralWeak · iconOnly(색 채운 주 행동 아님 — 카카오 노랑과 다투지 않음) · 히어로를 지나면 나타남 · 누르면 맨 위로 + 초점은 히어로 문장
 */
export function ScrollTop({ hideOnDown = false, label = COMMON.toTop }: { hideOnDown?: boolean; label?: string } = {}) {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    return subscribe(() => {
      const y = window.scrollY;
      const down = y > last + 2;
      const up = y < last - 2;
      last = y;
      // 내려 읽는 동안은 숨김(글 · 쪽 번호를 덮지 않게) · 올릴 때 나타남 (W9 UX B #11 · A 도 2026-11-19 가이드 7-1)
      setShow((was) => (y <= window.innerHeight * 1.2 ? false : !hideOnDown ? true : down ? false : up ? true : was));
    });
  }, [hideOnDown]);
  return (
    <div className={s.toTop} data-show={show || undefined} inert={!show}>
      <ActionButton
        variant="neutralWeak"
        size="large"
        layout="iconOnly"
        aria-label={label}
        onClick={() => {
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          // 맨 위에 닿은 뒤 초점 이동 (시안 B 표지는 펼친 동안 inert)
          const focus = () => document.getElementById("hero-title")?.focus({ preventScroll: true });
          if (reduced) focus();
          else if ("onscrollend" in window) addEventListener("scrollend", focus, { once: true });
          else setTimeout(focus, 1200);
        }}
      >
        <Icon svg={GlyphArrowUp} />
      </ActionButton>
    </div>
  );
}
