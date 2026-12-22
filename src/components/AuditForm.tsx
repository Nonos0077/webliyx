"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { AuditFormData } from "@/lib/audit";
import { strata } from "@/lib/strata";
import { setFocus, setScanning, setScores } from "@/three/store";

const sectors = [
  { value: "fashion", label: "Mode et vêtements" },
  { value: "tech", label: "Tech et électronique" },
  { value: "food", label: "Alimentaire et boissons" },
  { value: "beauty", label: "Beauté et cosmétique" },
  { value: "home", label: "Maison et décoration" },
  { value: "other", label: "Autre" },
];

const SCAN_MS = 2600;

/** Chaque champ rempli remet une strate en place : le portrait se précise. */
function completeness(f: AuditFormData): number[] {
  const share = (...fields: string[]) =>
    35 + (65 * fields.filter((v) => v.trim()).length) / fields.length;
  return [
    share(f.ceoName),
    share(f.yearFounded),
    share(f.companyUrl),
    share(f.ceoLinkedin),
    share(f.companyName),
    share(f.companyName, f.companyUrl),
  ];
}

export function AuditForm({ initial }: { initial: Pick<AuditFormData, "ceoName" | "companyName"> }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<AuditFormData>({
    companyUrl: "",
    ceoLinkedin: "",
    sector: "tech",
    yearFounded: "",
    additionalNotes: "",
    ...initial,
  });

  useEffect(() => setScores(completeness(form)), [form]);
  useEffect(() => {
    setFocus(-1);
    return () => setScanning(false);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(form)) if (value.trim()) params.set(key, value.trim());
    const href = `/audit/results?${params}`;
    setScanning(true);
    router.prefetch(href);
    const timer = setTimeout(() => router.push(href), SCAN_MS);
    return () => clearTimeout(timer);
  }, [loading, form, router]);

  const bind = (name: keyof AuditFormData) => ({
    id: name,
    name,
    value: form[name],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
      const { value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
    },
  });
  const valid = form.companyName.trim() !== "" && form.ceoName.trim() !== "";

  return (
    <section className="audit" data-scene="form" data-ground={loading ? "ink" : "paper"}>
      <div
        className="audit-body"
        inert={loading}
        style={loading ? { opacity: 0, visibility: "hidden" } : undefined}
      >
        <h1>
          Qui <span className="whitespace-nowrap">voulez-vous</span>{" "}
          vérifier&nbsp;?
        </h1>
        <p>
          Deux noms suffisent. Chaque information en plus remet une strate du portrait à sa place et
          affine le score.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            window.scrollTo({ top: 0 });
            setLoading(true);
          }}
        >
          <fieldset>
            <legend>Le dirigeant</legend>
            <div className="fields">
              <div className="field">
                <label htmlFor="ceoName">Nom complet (obligatoire)</label>
                <input type="text" required autoComplete="off" placeholder="Jeanne Dupont" {...bind("ceoName")} />
              </div>
              <div className="field">
                <label htmlFor="ceoLinkedin">Profil LinkedIn</label>
                <input type="url" placeholder="https://linkedin.com/in/…" {...bind("ceoLinkedin")} />
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend>L&apos;entreprise</legend>
            <div className="fields">
              <div className="field">
                <label htmlFor="companyName">Nom (obligatoire)</label>
                <input type="text" required autoComplete="off" placeholder="MonShop SAS" {...bind("companyName")} />
              </div>
              <div className="field">
                <label htmlFor="companyUrl">Site web</label>
                <input type="url" placeholder="https://monshop.com" {...bind("companyUrl")} />
              </div>
              <div className="field">
                <label htmlFor="sector">Secteur d&apos;activité</label>
                <select {...bind("sector")}>
                  {sectors.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="yearFounded">Année de création</label>
                <input type="number" min="1900" max={new Date().getFullYear()} placeholder="2020" {...bind("yearFounded")} />
              </div>
              <div className="field wide">
                <label htmlFor="additionalNotes">Notes</label>
                <textarea rows={3} placeholder="Ce que vous savez déjà, ce qui vous fait hésiter" {...bind("additionalNotes")} />
              </div>
            </div>
          </fieldset>
          <button type="submit" className="button" disabled={!valid}>
            {valid ? "Lancer l'audit" : "Il manque le dirigeant ou l'entreprise"}
          </button>
        </form>
      </div>

      {loading && (
        <div className="scanning" role="status">
          <h2>On examine {form.ceoName.trim()}</h2>
          <ul>
            {strata.map((s, i) => (
              <li key={s.name} style={{ "--i": i } as React.CSSProperties}>{s.name}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
