/** Les six strates du buste, dans l'ordre des catégories renvoyées par generateAudit. */
export const strata = [
  {
    part: "Le front",
    name: "Identité et parcours",
    text: "Qui dirige l'entreprise, et si son parcours colle à ce qu'elle vend.",
  },
  {
    part: "Les yeux",
    name: "Expérience sectorielle",
    text: "Depuis quand l'entreprise existe, et ce que son dirigeant a déjà vu du secteur.",
  },
  {
    part: "Les oreilles",
    name: "Réputation en ligne",
    text: "Ce qui se dit de la boutique quand le vendeur n'est pas dans la pièce.",
  },
  {
    part: "La bouche",
    name: "Transparence et gouvernance",
    text: "Ce que l'entreprise accepte de dire d'elle-même : dirigeant, structure, informations légales.",
  },
  {
    part: "Le cou",
    name: "Solidité financière",
    text: "Ce qui tient la tête droite : ancienneté, stabilité, marges du secteur.",
  },
  {
    part: "Les épaules",
    name: "Conformité légale",
    text: "Ce que le dirigeant porte : mentions obligatoires, conformité, litiges éventuels.",
  },
];

export type Verdict = "mint" | "amber" | "red";

export function verdictOf(score: number): { ground: Verdict; label: string } {
  if (score >= 75) return { ground: "mint", label: "Confiance élevée" };
  if (score >= 50) return { ground: "amber", label: "Confiance modérée" };
  return { ground: "red", label: "Confiance insuffisante" };
}
