"use client";

import { useEffect, useRef, useState } from "react";
import { strata } from "@/lib/strata";
import { setFocus } from "@/three/store";

export function StrataSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const visible = r.top < vh * 0.6 && r.bottom > vh * 0.4;
      const p = Math.min(0.999, Math.max(0, -r.top / (r.height - vh)));
      const index = Math.floor(p * strata.length);
      setActive(index);
      setFocus(visible ? index : -1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      setFocus(-1);
    };
  }, []);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / strata.length) });
  };

  return (
    <section id="criteres" ref={ref} className="strates" data-scene="strates" data-ground="ink">
      <div className="strates-pin">
        <h2 className="strates-title">Six critères, de la tête aux épaules</h2>
        <ol>
          {strata.map((s, i) => (
            <li
              key={s.name}
              data-stratum-label={i}
              data-active={i === active}
              style={{ "--i": i } as React.CSSProperties}
            >
              <button type="button" onClick={() => goTo(i)} aria-current={i === active}>
                {s.name}
              </button>
              <p>
                <strong>{s.part}.</strong> {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
