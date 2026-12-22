import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer" data-scene="none" data-ground="ink">
      <div className="footer-top">
        <div>
          <Logo />
          <p>L&apos;audit des commerces en ligne par la crédibilité de leurs dirigeants.</p>
        </div>
        <nav aria-label="Pied de page">
          <Link href="/#criteres">Les six critères</Link>
          <Link href="/#rapport">Le rapport</Link>
          <Link href="/#tarifs">Tarifs</Link>
          <Link href="/audit">Lancer un audit</Link>
        </nav>
        <ul>
          <li>Mentions légales</li>
          <li>Politique de confidentialité</li>
          <li>CGU</li>
        </ul>
      </div>
      <p className="footer-end">
        <span>© {new Date().getFullYear()} AuditCEO. Tous droits réservés.</span>
        <span>Propulsé par Webliyx</span>
      </p>
    </footer>
  );
}
