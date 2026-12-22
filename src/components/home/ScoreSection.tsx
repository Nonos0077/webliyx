"use client";

import { useEffect, useState } from "react";
import { verdictOf } from "@/lib/strata";
import { setScores } from "@/three/store";

/** Chaque critère s'écarte un peu du score global, comme dans un vrai rapport. */
const SPREAD = [6, -9, 4, -14, 8, 5];

export function ScoreSection() {
  const [score, setScore] = useState(58);
  const verdict = verdictOf(score);

  useEffect(() => {
    // Les écarts s'effacent aux extrêmes : 100 est parfaitement aligné.
    const room = Math.min(1, (100 - score) / 25);
    setScores(SPREAD.map((d) => score + d * room));
  }, [score]);

  return (
    <section className="score" data-scene="score" data-ground={verdict.ground}>
      <p
        className="score-number"
        style={{ "--n": String(score).length } as React.CSSProperties}
        aria-hidden="true"
      >
        {score}
      </p>
      <div className="score-front">
        <div className="score-text">
          <h2>Un dirigeant fiable tient d&apos;un bloc</h2>
          <p>
            Chaque critère faible décale sa strate. Plus le score baisse, plus le portrait se
            disloque. Faites-le bouger.
          </p>
        </div>
        <div className="score-control">
          <label htmlFor="score-range">
            Score de confiance <output htmlFor="score-range">{score}/100</output>
          </label>
          <input
            id="score-range"
            type="range"
            min={10}
            max={100}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
          />
          <p aria-live="polite">{verdict.label}</p>
        </div>
      </div>
    </section>
  );
}
