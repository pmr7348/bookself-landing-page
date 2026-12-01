import { Divider, Footer } from "@seed-design/react";
import { COMMON } from "../../data/landing";
import s from "./landing.module.css";

/** 바닥글 — SEED Footer.LinkText · Divider · 같은 탭 (W2 C12 · W4 Q8) */
export function PageFooter() {
  return (
    <footer className={s.footer} data-seed-color-mode="dark-only">
      <Divider />
      <div className={`bl-wrap ${s.footerInner}`}>
        <p className={s.footerBrand}>
          <img src="/assets/brand/app-icon.svg" alt="" width={24} height={24} />
          <span>
            <strong>{COMMON.brand}</strong> {COMMON.slogan}
          </span>
        </p>
        <nav aria-label={COMMON.footerNav}>
          <ul className={s.footerLinks}>
            {COMMON.footer.map((l) => (
              <li key={l.label}>
                <Footer.LinkText size="medium" href={l.href}>
                  {l.label}
                </Footer.LinkText>
              </li>
            ))}
          </ul>
        </nav>
        <p className={s.copyright}>{COMMON.copyright}</p>
      </div>
    </footer>
  );
}
