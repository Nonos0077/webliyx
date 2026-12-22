"use client";

import { useEffect } from "react";
import type { AuditCategory } from "@/lib/audit";
import { strata } from "@/lib/strata";
import { setFocus, setScanning, setScores } from "@/three/store";

/** Les six notes : elles disloquent le buste, et survoler une ligne éclaire sa strate. */
export function ReportCategories({ categories }: { categories: AuditCategory[] }) {
  useEffect(() => {
    setScanning(false);
    setScores(categories.map((c) => c.score));
    return () => setFocus(-1);
  }, [categories]);

  return (
    <div>
      {categories.map((cat, i) => (
        <article
          key={cat.name}
          className="cat"
          onPointerEnter={(e) => e.pointerType === "mouse" && setFocus(i)}
          onPointerLeave={() => setFocus(-1)}
        >
          <div className="cat-top">
            <h2>{strata[i].name}</h2>
            <b>{cat.score}</b>
          </div>
          <div className="bar">
            <i style={{ width: `${cat.score}%` }} />
          </div>
          <ul>
            {cat.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function PrintButton() {
  return (
    <button type="button" className="button quiet" onClick={() => window.print()}>
      Imprimer le rapport
    </button>
  );
}
