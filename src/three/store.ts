/**
 * État partagé entre l'interface React et la scène 3D.
 * Volontairement mutable : la scène le lit à chaque image, sans re-rendu.
 */
export const STRATA_COUNT = 6;

export const stage = {
  /** Notes (0-100) qui alignent ou disloquent les six strates. */
  scores: [100, 100, 100, 100, 100, 100] as number[],
  /** Strate mise en avant, -1 pour aucune. */
  focus: -1,
  /** Analyse en cours : le plan de coupe balaie le buste. */
  scanning: false,
};

export function setScores(scores: number[]) {
  stage.scores = scores;
}
export function setFocus(index: number) {
  stage.focus = index;
}
export function setScanning(on: boolean) {
  stage.scanning = on;
}
