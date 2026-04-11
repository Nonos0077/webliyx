"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AuditFormData } from "@/lib/audit";

const sectors = [
  { value: "fashion", label: "Mode & Vêtements" },
  { value: "tech", label: "Tech & Électronique" },
  { value: "food", label: "Alimentaire & Boissons" },
  { value: "beauty", label: "Beauté & Cosmétique" },
  { value: "home", label: "Maison & Décoration" },
  { value: "other", label: "Autre" },
];

export default function AuditPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState<AuditFormData>({
    companyName: "",
    companyUrl: "",
    ceoName: "",
    ceoLinkedin: "",
    sector: "tech",
    yearFounded: "",
    additionalNotes: "",
  });

  const updateField = (field: keyof AuditFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Encode form data in URL params for results page
    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    // Simulate processing delay
    setTimeout(() => {
      router.push(`/audit/results?${params.toString()}`);
    }, 1500);
  };

  const isValid = form.companyName.trim() && form.ceoName.trim();

  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-4">
            <svg
              className="h-4 w-4 text-primary-light"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-xs font-medium text-primary-light">
              Nouvel audit
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Lancer un audit{" "}
            <span className="text-primary-light">e-commerce</span>
          </h1>
          <p className="mt-3 text-muted">
            Renseignez les informations sur l&apos;entreprise et son dirigeant pour
            obtenir un score de confiance détaillé.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="gradient-card rounded-2xl border border-border p-6 sm:p-8 space-y-8">
            {/* Company Section */}
            <div>
              <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                <svg
                  className="h-5 w-5 text-primary-light"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                  />
                </svg>
                Entreprise e-commerce
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Nom de l&apos;entreprise <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.companyName}
                    onChange={(e) => updateField("companyName", e.target.value)}
                    placeholder="Ex: MonShop SAS"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Site web
                  </label>
                  <input
                    type="url"
                    value={form.companyUrl}
                    onChange={(e) => updateField("companyUrl", e.target.value)}
                    placeholder="https://monshop.com"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Secteur d&apos;activité
                  </label>
                  <select
                    value={form.sector}
                    onChange={(e) => updateField("sector", e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  >
                    {sectors.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Année de création
                  </label>
                  <input
                    type="number"
                    value={form.yearFounded}
                    onChange={(e) => updateField("yearFounded", e.target.value)}
                    placeholder="2020"
                    min="1900"
                    max={new Date().getFullYear()}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-border" />

            {/* CEO Section */}
            <div>
              <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                <svg
                  className="h-5 w-5 text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
                Dirigeant (CEO)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Nom complet du CEO <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.ceoName}
                    onChange={(e) => updateField("ceoName", e.target.value)}
                    placeholder="Ex: Jean Dupont"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Profil LinkedIn
                  </label>
                  <input
                    type="url"
                    value={form.ceoLinkedin}
                    onChange={(e) => updateField("ceoLinkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/jean-dupont"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-border" />

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Notes complémentaires{" "}
                <span className="text-muted font-normal">(optionnel)</span>
              </label>
              <textarea
                value={form.additionalNotes}
                onChange={(e) => updateField("additionalNotes", e.target.value)}
                placeholder="Informations supplémentaires pour affiner l'audit..."
                rows={3}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl gradient-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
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
                  Analyse en cours...
                </>
              ) : (
                <>
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Lancer l&apos;audit complet
                </>
              )}
            </button>
          </div>
        </form>

        {/* Info box */}
        <div className="mt-6 rounded-xl border border-border bg-surface-light/50 p-4 flex gap-3">
          <svg
            className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
            />
          </svg>
          <div>
            <p className="text-sm text-foreground font-medium">
              Comment fonctionne l&apos;analyse ?
            </p>
            <p className="text-xs text-muted mt-1">
              Notre algorithme croise les données publiques du dirigeant avec
              les informations de l&apos;entreprise pour évaluer 6 dimensions de
              confiance : identité, expérience, réputation, transparence,
              solidité financière et conformité légale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
