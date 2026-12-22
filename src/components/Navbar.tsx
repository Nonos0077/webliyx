"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/#criteres", label: "Les six critères" },
  { href: "/#rapport", label: "Le rapport" },
  { href: "/#tarifs", label: "Tarifs" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" data-open={open}>
      <Link href="/" aria-label="AuditCEO, accueil" onClick={() => setOpen(false)}>
        <Logo />
      </Link>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Fermer" : "Menu"}
      </button>
      <nav id="menu" aria-label="Navigation principale">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/audit" className="nav-cta" onClick={() => setOpen(false)}>
          Lancer un audit
        </Link>
      </nav>
    </header>
  );
}
