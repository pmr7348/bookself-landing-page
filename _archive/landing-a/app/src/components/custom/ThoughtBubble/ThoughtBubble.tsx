import styles from "./ThoughtBubble.module.css";

/** 속마음 말풍선 — 불투명 흰 면 · 꼬리 하나 · ① ② 같은 모양 (W2 C9 · ref:problem-02 · persona-01) */
export function ThoughtBubble({ text, lead, tail = "left" }: { text: string; lead: string; tail?: "left" | "right" }) {
  return (
    <p className={styles.root} data-tail={tail}>
      <span className="bl-sr-only">{lead} </span>
      {text}
    </p>
  );
}
