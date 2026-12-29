# BaseUp

Website for BaseUp, the trail and running store of La Laguna: [baseup.mx](https://baseup.mx).

Next.js, React, Tailwind CSS, TypeScript, Biome and Bun. Design rules are in [DESIGN.md](DESIGN.md).

```sh
bun install
bun run dev        # http://localhost:3000
bun run lint && bun run typecheck && bun run test && bun run build
```

| Where                       | What                                                                     |
| --------------------------- | ------------------------------------------------------------------------ |
| `src/lib/site.ts`           | Contact links and group run details                                      |
| `src/lib/routes.ts`         | Routes. Slugs are printed on QR codes, so they never change              |
| `src/app/globals.css`       | Design tokens and motion                                                 |
| `brand/`                    | Logos, fonts, palette and social references                              |
| `scripts/import-routes.mjs` | Builds map data, clean GPX files and share images from the source tracks |

To add a route: add its GPX and relief image, add it to `scripts/import-routes.mjs` and `src/lib/routes.ts`, then run `bun run import:routes "<path to Design Assets>"`.
