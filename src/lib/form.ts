import type { AuditFormData } from "./audit";

export type RawParams = Record<string, string | string[] | undefined>;

/** Lit un champ du formulaire dans les paramètres d'URL. */
export function readParam(params: RawParams, key: keyof AuditFormData): string {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}
