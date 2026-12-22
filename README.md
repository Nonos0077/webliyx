# AuditCEO

Audit de sites e-commerce à partir de leur dirigeant. Next.js 16, React 19, Three.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Le buste

Tout le site tourne autour d'un buste en 140 lamelles, découpé en six strates : une par critère d'audit.

| Fichier | Rôle |
| --- | --- |
| `scripts/bake-bust.mjs` | Sculpte le buste et génère `public/bust.bin` (`node scripts/bake-bust.mjs`) |
| `src/three/bust.ts` | Géométrie des lamelles et shaders |
| `src/three/engine.ts` | Cadrage, lumière et animation de chaque scène |
| `src/three/store.ts` | Notes, focus et état d'analyse envoyés par l'interface à la scène |
| `src/components/Stage.tsx` | Canvas persistant et couleur de fond selon la section |

Une section choisit sa scène et sa couleur avec `data-scene` et `data-ground`. `data-scene="none"` désigne une section pleine, qui recouvre le canvas.

Le score vient de `src/lib/audit.ts`. Il est calculé à partir du formulaire seul, sans source externe.
