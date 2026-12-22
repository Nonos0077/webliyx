import Link from "next/link";
import { ScoreSection } from "@/components/home/ScoreSection";
import { StrataSection } from "@/components/home/StrataSection";
import { Tilt } from "@/components/home/Tilt";
import { generateAudit } from "@/lib/audit";
import { strata, verdictOf } from "@/lib/strata";

const plans = [
  {
    name: "Découverte",
    price: "Gratuit",
    period: "",
    description: "Pour un premier audit rapide",
    features: [
      "1 audit par mois",
      "Score global de confiance",
      "3 catégories d'analyse",
      "Recommandations de base",
    ],
    cta: "Commencer gratuitement",
  },
  {
    name: "Professionnel",
    price: "29 €",
    period: "par mois",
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
  },
  {
    name: "Entreprise",
    price: "99 €",
    period: "par mois",
    description: "Pour les fonds et les institutions",
    features: [
      "Tout le plan Professionnel",
      "API d'intégration",
      "Audits en masse",
      "Tableaux de bord avancés",
      "Alertes en temps réel",
      "Account manager dédié",
    ],
    cta: "Contacter l'équipe",
  },
];

const sample = generateAudit({
  companyName: "Maison Aubrac",
  companyUrl: "https://maison-aubrac.example",
  ceoName: "Claire Vasseur",
  ceoLinkedin: "",
  sector: "home",
  yearFounded: "2017",
  additionalNotes: "",
});

export default function HomePage() {
  const verdict = verdictOf(sample.overallScore);

  return (
    <>
      <section className="hero" data-scene="hero" data-ground="red">
        <h1>
          <span>Qui</span> <span>vend&nbsp;?</span>
        </h1>
        <div className="hero-front">
          <p>
            Une boutique en ligne montre ses produits, rarement son patron. AuditCEO note un{" "}
            <span className="whitespace-nowrap">e-commerce</span> à partir de la personne qui le
            dirige.
          </p>
          <form action="/audit" className="hero-form">
            <label htmlFor="hero-ceo">Nom du dirigeant</label>
            <input id="hero-ceo" name="ceoName" autoComplete="off" placeholder="Jeanne Dupont" />
            <label htmlFor="hero-company">Entreprise</label>
            <input id="hero-company" name="companyName" autoComplete="off" placeholder="MonShop" />
            <button type="submit" className="button">Lancer un audit gratuit</button>
          </form>
        </div>
      </section>

      <section className="scan" data-scene="scan" data-ground="ink">
        <div className="scan-pin">
          <h2>La vitrine se refait en une nuit</h2>
          <p>
            Un thème acheté, des photos de stock, trente avis&nbsp;: de l&apos;extérieur, toutes les
            boutiques se ressemblent. L&apos;audit traverse la façade et s&apos;arrête sur la
            personne qui signe.
          </p>
        </div>
      </section>

      <StrataSection />
      <ScoreSection />

      <section id="rapport" className="rapport" data-scene="none" data-ground="paper">
        <div className="rapport-head">
          <h2>Deux noms à donner, un rapport à lire</h2>
          <p>
            Le dirigeant et l&apos;entreprise suffisent pour lancer l&apos;audit. Le rapport arrive en
            quelques secondes, avec six notes, les risques et ce qu&apos;il reste à vérifier.
          </p>
        </div>
        <Tilt className="sheet-stage">
          <article className="sheet" data-verdict={verdict.ground} aria-label="Exemple de rapport">
            <header>
              <div>
                <h3>{sample.companyName}</h3>
                <p>Dirigée par {sample.ceoName}. Exemple fictif.</p>
              </div>
              <p className="sheet-score">
                {sample.overallScore}
                <span>{verdict.label}</span>
              </p>
            </header>
            <ul className="bars">
              {sample.categories.map((c, i) => (
                <li key={c.name}>
                  <span>{strata[i].name}</span>
                  <i style={{ "--v": c.score } as React.CSSProperties} />
                  <b>{c.score}</b>
                </li>
              ))}
            </ul>
            <div className="sheet-foot">
              <div>
                <h4>Point fort</h4>
                <p>{sample.strengths[1]}</p>
              </div>
              <div>
                <h4>Risque</h4>
                <p>{sample.risks[2]}</p>
              </div>
              <div>
                <h4>À faire</h4>
                <p>{sample.recommendations[0]}</p>
              </div>
            </div>
          </article>
        </Tilt>
      </section>

      <section id="tarifs" className="tarifs" data-scene="none" data-ground="paper">
        <h2>Tarifs</h2>
        <div className="slabs">
          {plans.map((plan) => (
            <article key={plan.name} className="slab">
              <div className="slab-name">
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              <p className="slab-price">
                {plan.price}
                {plan.period && <span>{plan.period}</span>}
              </p>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="/audit" className="button">{plan.cta}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="final" data-scene="final" data-ground="red">
        <h2>Regardez qui signe avant de signer</h2>
        <Link href="/audit" className="button">Lancer un audit gratuit</Link>
      </section>
    </>
  );
}
