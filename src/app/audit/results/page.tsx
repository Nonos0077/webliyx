"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ScoreRing } from "@/components/ScoreRing";
import { generateAudit } from "@/lib/audit";
import type { AuditFormData } from "@/lib/audit";

function getScoreColorClass(score: number): string {
  if (score >= 75) return "text-success";
  if (score >= 50) return "text-warning";
  return "text-danger";
}

function getScoreBgClass(score: number): string {
  if (score >= 75) return "bg-success/10 border-success/20";
  if (score >= 50) return "bg-warning/10 border-warning/20";
  return "bg-danger/10 border-danger/20";
}

function getScoreBarColor(score: number): string {
  if (score >= 75) return "bg-success";
  if (score >= 50) return "bg-warning";
  return "bg-danger";
}

function AuditResults() {
  const searchParams = useSearchParams();

  const formData: AuditFormData = {
    companyName: searchParams.get("companyName") || "Entreprise inconnue",
    companyUrl: searchParams.get("companyUrl") || "",
    ceoName: searchParams.get("ceoName") || "CEO inconnu",
    ceoLinkedin: searchParams.get("ceoLinkedin") || "",
    sector: searchParams.get("sector") || "other",
    yearFounded: searchParams.get("yearFounded") || "2020",
    additionalNotes: searchParams.get("additionalNotes") || "",
  };

  const result = generateAudit(formData);

  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/audit"
              className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors mb-3"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Nouvel audit
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Rapport d&apos;audit
            </h1>
            <p className="text-sm text-muted mt-1">
              {result.companyName} — Généré le {result.date}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted bg-surface-light rounded-lg px-3 py-1.5 border border-border">
              ID: #AUD-{Math.abs(result.overallScore * 137).toString(16).slice(0, 6).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Top Summary Card */}
        <div className="gradient-card rounded-2xl border border-border p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Score */}
            <div className="flex justify-center">
              <ScoreRing
                score={result.overallScore}
                size={160}
                label="Score global de confiance"
              />
            </div>

            {/* CEO Profile */}
            <div className="md:col-span-2">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary-light text-xl font-bold flex-shrink-0">
                  {result.ceoName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {result.ceoName}
                  </h2>
                  <p className="text-sm text-muted">
                    CEO de {result.companyName}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: "Expérience",
                    value: result.ceoProfile.experience,
                  },
                  {
                    label: "Réputation",
                    value: result.ceoProfile.reputation,
                  },
                  {
                    label: "Transparence",
                    value: result.ceoProfile.transparency,
                  },
                  {
                    label: "Leadership",
                    value: result.ceoProfile.leadership,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-background border border-border p-3 text-center"
                  >
                    <div className="text-xs text-muted mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-foreground">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Scores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {result.categories.map((cat) => (
            <div
              key={cat.name}
              className="gradient-card rounded-xl border border-border p-5 hover:border-primary/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{cat.icon}</span>
                  <h3 className="text-sm font-semibold text-white">
                    {cat.name}
                  </h3>
                </div>
                <span
                  className={`text-lg font-bold ${getScoreColorClass(cat.score)}`}
                >
                  {cat.score}
                </span>
              </div>

              {/* Score bar */}
              <div className="h-2 rounded-full bg-border mb-4 overflow-hidden">
                <div
                  className={`h-full rounded-full ${getScoreBarColor(cat.score)} transition-all duration-1000`}
                  style={{ width: `${cat.score}%` }}
                />
              </div>

              {/* Details */}
              <ul className="space-y-2">
                {cat.details.map((detail, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-muted"
                  >
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 ${getScoreBarColor(cat.score)}`}
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Strengths, Risks, Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Strengths */}
          <div className="rounded-xl border border-success/20 bg-success/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="h-5 w-5 text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-sm font-semibold text-success">
                Points forts
              </h3>
            </div>
            <ul className="space-y-2">
              {result.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted">
                  <svg
                    className="h-3.5 w-3.5 text-success flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Risks */}
          <div className="rounded-xl border border-danger/20 bg-danger/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="h-5 w-5 text-danger"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
              <h3 className="text-sm font-semibold text-danger">
                Risques identifiés
              </h3>
            </div>
            <ul className="space-y-2">
              {result.risks.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted">
                  <svg
                    className="h-3.5 w-3.5 text-danger flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                    />
                  </svg>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="h-5 w-5 text-primary-light"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                />
              </svg>
              <h3 className="text-sm font-semibold text-primary-light">
                Recommandations
              </h3>
            </div>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-muted"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-light flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Overall verdict */}
        <div
          className={`rounded-2xl border p-6 text-center ${getScoreBgClass(result.overallScore)}`}
        >
          <h3 className="text-lg font-bold text-white mb-2">
            Verdict global
          </h3>
          <p className="text-sm text-muted max-w-2xl mx-auto">
            {result.overallScore >= 75
              ? `L'analyse du profil de ${result.ceoName} révèle un dirigeant crédible et transparent. L'entreprise ${result.companyName} présente un niveau de confiance élevé. Les indicateurs sont globalement positifs pour un partenariat ou un investissement.`
              : result.overallScore >= 50
                ? `L'analyse du profil de ${result.ceoName} révèle un niveau de confiance modéré. Certains points nécessitent une investigation complémentaire avant de s'engager avec ${result.companyName}. Nous recommandons de suivre les recommandations ci-dessus.`
                : `L'analyse du profil de ${result.ceoName} soulève des préoccupations significatives. Le niveau de confiance envers ${result.companyName} est insuffisant en l'état. Une investigation approfondie est fortement recommandée avant toute décision.`}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/audit"
            className="inline-flex items-center gap-2 rounded-xl gradient-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            Nouvel audit
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-surface-light hover:border-primary/30"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"
              />
            </svg>
            Imprimer le rapport
          </button>
        </div>
      </div>
    </section>
  );
}

export default function AuditResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="inline-flex items-center gap-3">
              <svg
                className="animate-spin h-6 w-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              <span className="text-muted">Chargement du rapport...</span>
            </div>
          </div>
        </div>
      }
    >
      <AuditResults />
    </Suspense>
  );
}
