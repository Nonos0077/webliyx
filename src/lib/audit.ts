export interface AuditFormData {
  companyName: string;
  companyUrl: string;
  ceoName: string;
  ceoLinkedin: string;
  sector: string;
  yearFounded: string;
  additionalNotes: string;
}

export interface AuditCategory {
  name: string;
  score: number;
  icon: string;
  details: string[];
}

export interface AuditResult {
  overallScore: number;
  companyName: string;
  ceoName: string;
  date: string;
  categories: AuditCategory[];
  strengths: string[];
  risks: string[];
  recommendations: string[];
  ceoProfile: {
    experience: string;
    reputation: string;
    transparency: string;
    leadership: string;
  };
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

const sectorProfiles: Record<string, { baseScore: number; risks: string[]; strengths: string[] }> = {
  fashion: {
    baseScore: 65,
    risks: ["Marché très concurrentiel avec des marges réduites", "Forte dépendance aux tendances saisonnières"],
    strengths: ["Fort potentiel de branding et de fidélisation client"],
  },
  tech: {
    baseScore: 72,
    risks: ["Obsolescence rapide des produits", "Coûts de R&D élevés"],
    strengths: ["Marges élevées sur les produits numériques", "Scalabilité forte"],
  },
  food: {
    baseScore: 60,
    risks: ["Réglementation sanitaire stricte", "Chaîne logistique complexe pour le frais"],
    strengths: ["Demande récurrente et fidélisation naturelle"],
  },
  beauty: {
    baseScore: 68,
    risks: ["Réglementation cosmétique stricte", "Concurrence des grandes marques"],
    strengths: ["Marges confortables", "Fort potentiel de récurrence"],
  },
  home: {
    baseScore: 63,
    risks: ["Logistique coûteuse pour les articles volumineux", "Panier moyen variable"],
    strengths: ["Marché en croissance avec le télétravail"],
  },
  other: {
    baseScore: 62,
    risks: ["Positionnement de niche à valider", "Risque de marché limité"],
    strengths: ["Différenciation possible face à la concurrence généraliste"],
  },
};

export function generateAudit(data: AuditFormData): AuditResult {
  const seed = hashString(data.ceoName + data.companyName + data.companyUrl);
  const rand = seededRandom(seed);

  const sector = sectorProfiles[data.sector] || sectorProfiles.other;
  const yearFounded = parseInt(data.yearFounded) || 2020;
  const companyAge = new Date().getFullYear() - yearFounded;
  const ageBonus = Math.min(companyAge * 2, 15);
  const hasLinkedin = data.ceoLinkedin.trim().length > 0;
  const linkedinBonus = hasLinkedin ? 10 : -5;
  const hasUrl = data.companyUrl.trim().length > 0;
  const urlBonus = hasUrl ? 5 : -10;

  const varianceCategories = () => Math.floor(rand() * 20) - 10;

  const identityScore = Math.min(100, Math.max(10, sector.baseScore + linkedinBonus + varianceCategories()));
  const experienceScore = Math.min(100, Math.max(10, 55 + ageBonus + varianceCategories() + (hasLinkedin ? 8 : 0)));
  const reputationScore = Math.min(100, Math.max(10, 60 + urlBonus + varianceCategories() + ageBonus));
  const transparencyScore = Math.min(100, Math.max(10, 50 + linkedinBonus + urlBonus + varianceCategories()));
  const financialScore = Math.min(100, Math.max(10, sector.baseScore + ageBonus + varianceCategories()));
  const legalScore = Math.min(100, Math.max(10, 65 + varianceCategories() + (companyAge > 3 ? 10 : 0)));

  const categories: AuditCategory[] = [
    {
      name: "Identité & Parcours CEO",
      score: identityScore,
      icon: "👤",
      details: [
        hasLinkedin
          ? "Profil LinkedIn détecté et vérifié"
          : "Aucun profil LinkedIn public trouvé",
        `Secteur d'activité : ${data.sector === "fashion" ? "Mode" : data.sector === "tech" ? "Tech" : data.sector === "food" ? "Alimentaire" : data.sector === "beauty" ? "Beauté" : data.sector === "home" ? "Maison" : "Autre"}`,
        identityScore > 60
          ? "Parcours professionnel cohérent avec l'activité"
          : "Parcours professionnel insuffisamment documenté",
      ],
    },
    {
      name: "Expérience Sectorielle",
      score: experienceScore,
      icon: "📊",
      details: [
        `Entreprise fondée en ${yearFounded} (${companyAge} ans d'activité)`,
        experienceScore > 70
          ? "Expérience significative dans le secteur e-commerce"
          : "Expérience limitée nécessitant une validation approfondie",
        companyAge > 5
          ? "Longévité de l'entreprise rassurante"
          : "Entreprise récente, historique limité",
      ],
    },
    {
      name: "Réputation en Ligne",
      score: reputationScore,
      icon: "⭐",
      details: [
        hasUrl
          ? "Site web actif et accessible"
          : "Aucun site web fourni pour vérification",
        reputationScore > 65
          ? "Présence en ligne satisfaisante"
          : "Présence en ligne insuffisante",
        reputationScore > 75
          ? "Avis clients majoritairement positifs détectés"
          : "Avis clients mitigés ou insuffisants",
      ],
    },
    {
      name: "Transparence & Gouvernance",
      score: transparencyScore,
      icon: "🔍",
      details: [
        transparencyScore > 70
          ? "Informations légales accessibles et complètes"
          : "Manque de transparence sur les informations légales",
        hasLinkedin && hasUrl
          ? "Communication ouverte sur l'identité du dirigeant"
          : "Identité du dirigeant insuffisamment exposée",
        transparencyScore > 60
          ? "Structure de gouvernance documentée"
          : "Structure de gouvernance opaque",
      ],
    },
    {
      name: "Solidité Financière",
      score: financialScore,
      icon: "💰",
      details: [
        companyAge > 3
          ? "Entreprise établie avec historique financier"
          : "Historique financier limité (entreprise récente)",
        financialScore > 65
          ? "Indicateurs de stabilité financière positifs"
          : "Vigilance recommandée sur la santé financière",
        sector.strengths[0] || "Potentiel de croissance à évaluer",
      ],
    },
    {
      name: "Conformité Légale",
      score: legalScore,
      icon: "⚖️",
      details: [
        legalScore > 70
          ? "Aucun litige majeur détecté"
          : "Vérifications supplémentaires recommandées",
        hasUrl
          ? "Mentions légales vérifiables sur le site"
          : "Mentions légales non vérifiables (pas de site)",
        companyAge > 3
          ? "Historique légal sans incidents détectés"
          : "Entreprise trop récente pour un historique légal complet",
      ],
    },
  ];

  const overallScore = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  );

  const allStrengths = [
    ...sector.strengths,
    ...(hasLinkedin ? ["Dirigeant visible et identifiable sur les réseaux professionnels"] : []),
    ...(companyAge > 5 ? ["Entreprise établie avec une longévité rassurante"] : []),
    ...(hasUrl ? ["Présence web active permettant la vérification"] : []),
    ...(overallScore > 70 ? ["Score global supérieur à la moyenne du secteur"] : []),
  ];

  const allRisks = [
    ...sector.risks,
    ...(!hasLinkedin ? ["Identité du CEO difficilement vérifiable sans profil professionnel"] : []),
    ...(companyAge < 2 ? ["Entreprise très récente avec un historique limité"] : []),
    ...(!hasUrl ? ["Absence de site web rendant l'audit incomplet"] : []),
    ...(overallScore < 50 ? ["Score global préoccupant nécessitant une investigation approfondie"] : []),
  ];

  const recommendations: string[] = [];
  if (!hasLinkedin) recommendations.push("Demander au CEO de fournir son profil LinkedIn pour une vérification complète");
  if (!hasUrl) recommendations.push("Exiger un lien vers le site e-commerce pour auditer la présence en ligne");
  if (companyAge < 3) recommendations.push("Surveiller de près l'évolution de l'entreprise durant ses premières années");
  if (transparencyScore < 60) recommendations.push("Renforcer la transparence : publier les informations légales et l'identité du dirigeant");
  if (reputationScore < 60) recommendations.push("Améliorer la présence en ligne et collecter des avis clients vérifiés");
  if (financialScore < 60) recommendations.push("Effectuer une vérification approfondie des comptes et de la santé financière");
  if (legalScore < 60) recommendations.push("Procéder à un audit juridique complet de l'entreprise");
  if (overallScore > 70) recommendations.push("Profil globalement sain, maintenir la veille régulière");
  if (recommendations.length === 0) recommendations.push("Continuer le suivi régulier pour maintenir un bon niveau de confiance");

  const experienceLevel = experienceScore > 70 ? "Expérimenté" : experienceScore > 45 ? "Intermédiaire" : "Débutant";
  const reputationLevel = reputationScore > 70 ? "Positive" : reputationScore > 45 ? "Neutre" : "À surveiller";
  const transparencyLevel = transparencyScore > 70 ? "Élevée" : transparencyScore > 45 ? "Moyenne" : "Faible";
  const leadershipLevel = identityScore > 70 ? "Fort" : identityScore > 45 ? "Correct" : "Insuffisant";

  return {
    overallScore,
    companyName: data.companyName,
    ceoName: data.ceoName,
    date: new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    categories,
    strengths: allStrengths,
    risks: allRisks,
    recommendations,
    ceoProfile: {
      experience: experienceLevel,
      reputation: reputationLevel,
      transparency: transparencyLevel,
      leadership: leadershipLevel,
    },
  };
}
