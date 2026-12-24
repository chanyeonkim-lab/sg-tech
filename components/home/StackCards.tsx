"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type StackTone = "navy" | "blue" | "white" | "bright" | "pale";

export interface StackItem {
  title: string;
  label: string;
  tone: StackTone;
  body: ReactNode;
}

const TONES: Record<StackTone, { bg: string; fg: string; mu: string; line: string }> = {
  navy: { bg: "#001E5B", fg: "#FFFFFF", mu: "#90D0FE", line: "rgba(255,255,255,.14)" },
  blue: { bg: "#022AC0", fg: "#FFFFFF", mu: "#CFE9FE", line: "rgba(255,255,255,.14)" },
  white: { bg: "#FFFFFF", fg: "#001E5B", mu: "#3A4F7A", line: "#CFE9FE" },
  bright: { bg: "#066AFE", fg: "#FFFFFF", mu: "#E8F2FF", line: "rgba(255,255,255,.18)" },
  pale: { bg: "#EAF5FE", fg: "#001E5B", mu: "#3A4F7A", line: "#CFE9FE" },
};

const HEADER = 68;
const TOP = 96;

export function StackCards({ items }: { items: StackItem[] }) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = refs.current;
      if (!mq.matches) {
        cards.forEach((c) => {
          if (!c) return;
          c.style.transform = "";
          const b = c.querySelector<HTMLElement>("[data-body]");
          if (b) b.style.opacity = "";
        });
        return;
      }
      let current = 0;
      cards.forEach((c, i) => {
        if (!c) return;
        const next = cards[i + 1];
        let p = 0;
        if (next) {
          const stickTop = TOP + (i + 1) * HEADER;
          const dist = next.getBoundingClientRect().top - stickTop;
          p = Math.min(1, Math.max(0, 1 - dist / c.offsetHeight));
        }
        c.style.transform = `scale(${1 - p * 0.04})`;
        const b = c.querySelector<HTMLElement>("[data-body]");
        if (b) b.style.opacity = String(1 - p * 0.9);
        if (c.getBoundingClientRect().top <= TOP + i * HEADER + 4) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const jump = (i: number) => {
    const c = refs.current[i];
    if (!c) return;
    // Place the card exactly at its sticky position.
    const parentTop = c.parentElement!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: parentTop + c.offsetTop - TOP - i * HEADER + 1, behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 lg:gap-10">
      <aside className="hidden md:grid sticky top-[120px] self-start gap-1.5" aria-label="섹션 목차">
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            onClick={() => jump(i)}
            className={`flex items-center gap-3 text-left px-4 py-3 rounded-full text-sm font-bold transition-colors duration-150 ${
              active === i ? "bg-white text-ink shadow-container" : "text-muted hover:text-ink"
            }`}
          >
            <i className={`w-2 h-2 rounded-full ${active === i ? "bg-eb-50" : "bg-current opacity-40"}`} />
            {it.title}
          </button>
        ))}
      </aside>
      <div className="md:pb-24">
        {items.map((it, i) => {
          const t = TONES[it.tone];
          const style = {
            "--fg": t.fg,
            "--mu": t.mu,
            "--line": t.line,
            background: t.bg,
            color: t.fg,
            "--stick-top": `${TOP + i * HEADER}px`,
          } as CSSProperties;
          return (
            <article
              key={it.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              style={style}
              className="relative md:sticky md:top-[var(--stick-top)] mb-6 md:mb-14 md:h-[540px] rounded-[28px] overflow-hidden origin-top shadow-[0_-10px_40px_rgba(0,30,91,0.16)] will-change-transform"
            >
              <header
                className="h-[60px] md:h-[68px] flex items-center justify-between px-6 md:px-9 font-bold text-[15px] md:text-[17px] border-b"
                style={{ borderColor: "var(--line)" }}
              >
                <span>{it.title}</span>
                <small className="text-[11px] md:text-xs tracking-[0.12em]" style={{ color: "var(--mu)" }}>
                  {it.label}
                </small>
              </header>
              <div data-body className="p-6 md:p-12 md:h-[calc(100%-68px)] transition-opacity duration-200">
                {it.body}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
