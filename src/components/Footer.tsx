import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <svg
                  className="h-4 w-4 text-white"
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
              </div>
              <span className="text-lg font-bold text-white">
                Audit<span className="text-primary-light">CEO</span>
              </span>
            </Link>
            <p className="text-sm text-muted max-w-md">
              La plateforme de référence pour auditer les commerces en ligne en
              analysant la crédibilité, le parcours et la réputation de leurs
              dirigeants.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Produit
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/#features"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link
                  href="/#pricing"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Tarifs
                </Link>
              </li>
              <li>
                <Link
                  href="/audit"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Lancer un audit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Légal
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-muted">
                  Mentions légales
                </span>
              </li>
              <li>
                <span className="text-sm text-muted">
                  Politique de confidentialité
                </span>
              </li>
              <li>
                <span className="text-sm text-muted">CGU</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} AuditCEO. Tous droits réservés.
          </p>
          <p className="text-xs text-muted">
            Propulsé par{" "}
            <span className="text-primary-light font-medium">Webliyx</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
