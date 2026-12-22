import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton, ReportCategories } from "@/components/ReportStage";
import { generateAudit } from "@/lib/audit";
import { readParam, type RawParams } from "@/lib/form";
import { verdictOf } from "@/lib/strata";

export const metadata: Metadata = { title: "Rapport d'audit – AuditCEO" };

function verdictText(score: number, ceo: string, company: string) {
  if (score >= 75)
    return `Le profil de ${ceo} est crédible et transparent. Pour ${company}, les indicateurs sont globalement positifs en vue d'un partenariat ou d'un investissement.`;
  if (score >= 50)
    return `Le profil de ${ceo} inspire une confiance modérée. Certains points demandent une vérification avant de vous engager avec ${company}.`;
  return `Le profil de ${ceo} soulève des préoccupations sérieuses. Faites une vérification approfondie avant toute décision concernant ${company}.`;
}

export default async function AuditResultsPage({
  searchParams,
}: {
  searchParams: Promise<RawParams>;
}) {
  const params = await searchParams;
  const result = generateAudit({
    companyName: readParam(params, "companyName") || "Entreprise inconnue",
    companyUrl: readParam(params, "companyUrl"),
    ceoName: readParam(params, "ceoName") || "CEO inconnu",
    ceoLinkedin: readParam(params, "ceoLinkedin"),
    sector: readParam(params, "sector") || "other",
    yearFounded: readParam(params, "yearFounded") || "2020",
    additionalNotes: readParam(params, "additionalNotes"),
  });
  const { overallScore: score, ceoProfile } = result;
  const verdict = verdictOf(score);
  const reference = (score * 137).toString(16).slice(0, 6).toUpperCase();
  const findings = [
    { title: "Points forts", items: result.strengths },
    { title: "Risques", items: result.risks },
    { title: "Recommandations", items: result.recommendations },
  ];

  return (
    <>
      <section className="result" data-scene="report" data-ground={verdict.ground}>
        <p
          className="result-number"
          style={{ "--n": String(score).length } as React.CSSProperties}
          aria-hidden="true"
        >
          {score}
        </p>
        <div className="result-body">
          <Link href="/audit">Nouvel audit</Link>
          <h1>{result.companyName}</h1>
          <p className="result-lede">
            Dirigée par {result.ceoName}. Rapport AUD-{reference} du {result.date}.
          </p>
          <div className="result-rest">
            <p className="result-verdict">
              {verdict.label}, {score} sur 100
            </p>
            <p className="result-lede" style={{ marginInline: 0 }}>
              {verdictText(score, result.ceoName, result.companyName)}
            </p>
            <dl className="profile">
              <div><dt>Expérience</dt><dd>{ceoProfile.experience}</dd></div>
              <div><dt>Réputation</dt><dd>{ceoProfile.reputation}</dd></div>
              <div><dt>Transparence</dt><dd>{ceoProfile.transparency}</dd></div>
              <div><dt>Leadership</dt><dd>{ceoProfile.leadership}</dd></div>
            </dl>
            <ReportCategories categories={result.categories} />
          </div>
        </div>
      </section>

      <section className="band" data-scene="none" data-ground="paper">
        <div className="findings">
          {findings.map((f) => (
            <div key={f.title}>
              <h2>{f.title}</h2>
              <ul>
                {f.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="result-actions">
          <Link href="/audit" className="button">Lancer un autre audit</Link>
          <PrintButton />
        </div>
        <p className="notice">
          Score indicatif, calculé à partir des informations saisies dans le formulaire. Aucune
          source externe n&apos;a été consultée : vérifiez chaque point avant de décider.
        </p>
      </section>
    </>
  );
}
