import Link from "next/link";

const features = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Analyse du CEO",
    description:
      "Vérification complète de l'identité, du parcours professionnel et de la réputation du dirigeant.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: "Score de Confiance",
    description:
      "Score sur 100 calculé sur 6 critères clés : identité, expérience, réputation, transparence, finances et légal.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    title: "Détection des Risques",
    description:
      "Identification des signaux d'alerte : manque de transparence, historique limité, litiges potentiels.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Vérification Légale",
    description:
      "Contrôle de la conformité légale, des mentions obligatoires et de l'historique juridique.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: "Rapport Détaillé",
    description:
      "Rapport complet avec scores par catégorie, points forts, risques identifiés et recommandations.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Résultats Instantanés",
    description:
      "Analyse complète en quelques secondes. Pas d'attente, pas de délai de traitement.",
  },
];

const pricingPlans = [
  {
    name: "Découverte",
    price: "Gratuit",
    period: "",
    description: "Idéal pour un premier audit rapide",
    features: [
      "1 audit par mois",
      "Score global de confiance",
      "3 catégories d'analyse",
      "Recommandations de base",
    ],
    cta: "Commencer gratuitement",
    popular: false,
  },
  {
    name: "Professionnel",
    price: "29€",
    period: "/mois",
    description: "Pour les investisseurs et partenaires",
    features: [
      "Audits illimités",
      "6 catégories d'analyse détaillées",
      "Profil CEO complet",
      "Export PDF des rapports",
      "Historique des audits",
      "Support prioritaire",
    ],
    cta: "Essai gratuit 14 jours",
    popular: true,
  },
  {
    name: "Entreprise",
    price: "99€",
    period: "/mois",
    description: "Pour les fonds et les institutions",
    features: [
      "Tout le plan Pro",
      "API d'intégration",
      "Audits en masse (batch)",
      "Tableaux de bord avancés",
      "Alertes en temps réel",
      "Account manager dédié",
    ],
    cta: "Contacter l'équipe",
    popular: false,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative gradient-hero overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary-light">
                Plateforme d&apos;audit e-commerce par analyse CEO
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Auditez un commerce en
              <br />
              <span className="bg-gradient-to-r from-primary-light via-secondary to-accent bg-clip-text text-transparent">
                analysant son CEO
              </span>
            </h1>

            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
              Évaluez la crédibilité et la fiabilité d&apos;un e-commerce en
              analysant le parcours, la réputation et la transparence de son
              dirigeant. Score de confiance sur 100.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/audit"
                className="inline-flex items-center gap-2 rounded-xl gradient-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
              >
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
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                Lancer un audit gratuit
              </Link>
              <Link
                href="/#features"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-sm font-medium text-foreground transition-all hover:bg-surface-light hover:border-primary/30"
              >
                En savoir plus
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
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
              {[
                { value: "2,400+", label: "Audits réalisés" },
                { value: "98%", label: "Précision" },
                { value: "<5s", label: "Temps d'analyse" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Une analyse complète en{" "}
              <span className="text-primary-light">6 dimensions</span>
            </h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              Notre algorithme évalue le dirigeant sur des critères objectifs
              pour vous fournir un score de confiance fiable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group gradient-card rounded-2xl border border-border p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-light group-hover:bg-primary/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Comment ça <span className="text-secondary">fonctionne</span> ?
            </h2>
            <p className="mt-4 text-muted">
              Trois étapes simples pour obtenir votre audit complet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Renseignez les informations",
                desc: "Entrez le nom du CEO, l'entreprise e-commerce, le site web et le secteur d'activité.",
              },
              {
                step: "02",
                title: "Analyse automatique",
                desc: "Notre algorithme analyse le profil du dirigeant sur 6 dimensions clés en quelques secondes.",
              },
              {
                step: "03",
                title: "Recevez le rapport",
                desc: "Consultez le score de confiance, les détails par catégorie et les recommandations.",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary text-white text-xl font-bold mb-4 shadow-lg shadow-primary/25">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Des <span className="text-accent">tarifs</span> adaptés à vos
              besoins
            </h2>
            <p className="mt-4 text-muted">
              Commencez gratuitement, évoluez selon votre usage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 transition-all ${
                  plan.popular
                    ? "border-primary bg-gradient-to-b from-primary/10 to-surface scale-105 shadow-xl shadow-primary/10"
                    : "border-border gradient-card hover:border-primary/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full gradient-primary px-3 py-1 text-xs font-semibold text-white">
                    Populaire
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-muted">{plan.period}</span>
                  )}
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-success mt-0.5"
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
                      <span className="text-sm text-muted">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/audit"
                  className={`mt-8 block text-center rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                    plan.popular
                      ? "gradient-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl"
                      : "border border-border text-foreground hover:bg-surface-light hover:border-primary/30"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero relative overflow-hidden">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Prêt à auditer votre prochain partenaire e-commerce ?
          </h2>
          <p className="mt-4 text-muted">
            Lancez votre premier audit gratuitement et prenez des décisions
            éclairées.
          </p>
          <Link
            href="/audit"
            className="mt-8 inline-flex items-center gap-2 rounded-xl gradient-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
          >
            Commencer maintenant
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
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
      </section>
    </>
  );
}
