# Md. Abdullah Anas — Developer Portfolio

A complete static portfolio with dedicated pages for experience, projects, skills, education, research and contact. Built with Next.js App Router, React, TypeScript and Tailwind CSS. It exports HTML and assets to `out/`; no backend, database or runtime API is required.

## Development

Requires Node.js 24. This repository uses pnpm and its committed lockfile for reproducible CI:

```sh
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:3000/`. npm also supports the scripts (`npm install`, `npm run dev`, `npm run lint`, `npx tsc --noEmit`, `npm run build`). Do not commit a second lockfile when using npm locally; CI installs from `pnpm-lock.yaml`.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm verify
```

`verify` checks every expected page and local link/asset in the exported HTML, including the repository prefix. Serve `out/` using a static server mounted at `/` to inspect the production build.

## Architecture

- `src/app/`: server-rendered pages, global styles, metadata routes and static project routes.
- `src/components/`: navigation/theme, project previews/filter, contact form, shared sections.
- `src/data/`: editable personal information, projects, career, skills, education and research.
- `src/types/`: portfolio data contracts.
- `src/lib/site.ts`: URL, asset and metadata configuration.
- `public/`: CV, local social preview and SVG favicon.
- `scripts/verify-export.mjs`: export verification.
- `.github/workflows/deploy.yml`: lint, types, export, verification and Pages deployment.

Server Components are the default. Client JavaScript is limited to navigation/theme controls, project filtering and the mailto form. All eight project pages are generated with `generateStaticParams`. Project previews are CSS artwork, explicitly identified as illustrative rather than screenshots. Theme preference is stored locally; reduced motion and keyboard focus are supported.

## GitHub Pages

Push this folder as the root of the `mdAbdullahAnas.github.io` repository on `main`. In repository Settings → Pages, choose **GitHub Actions** as the deployment source. The included workflow installs dependencies, runs lint/types, exports the site, checks local references, uploads `out/` and deploys it. This workspace preparation does not itself create a remote repository or publish the site.

The configured target is `https://mdabdullahanas.github.io/`.

Optional build variables:

| Variable | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://mdabdullahanas.github.io` | Origin only; no repository subpath |
| `NEXT_PUBLIC_BASE_PATH` | `/` | Root site; use a repository prefix (for example `/Website`) for a project site |

Set repository Actions variable `SITE_URL` to change the origin and `BASE_PATH` to change the prefix. For a project repository, set `BASE_PATH` to its repository prefix; for this root site, leave it unset or use `/` (normalized to an empty string). For a custom domain, configure it in GitHub Pages and add `public/CNAME` with the real domain, then set `SITE_URL` to its HTTPS origin and `BASE_PATH` to `/`. Rebuild whenever these change. No production metadata uses localhost.

## Updating content

Edit the typed objects in `src/data/`. To add a project, add an entry to `projects.ts` with a unique slug, factual descriptions, features, stack and verified links. Add its slug to the route list in the export verification script. All detail routes are generated automatically. Omit external URLs when unavailable; an internal detail page and GitHub profile fallback remain available. Add a new visual type only when a distinct preview is needed.

Replace `public/files/resume.pdf` to update both view and download links. Update the matching data records when career details change. Replace `public/images/og.png` to change the social preview.

## Sources and content decisions

The supplied one-page CV is the primary source for employment dates, responsibilities, education and research titles. GitHub's older profile differs on the NNSEL period and endpoint count; the site uses the newer CV (July–September 2026, 200+ endpoints). The supplied professional email is used consistently. The public LinkedIn page blocks automated access, so its content was not used as corroboration.

The reference `https://raajupahlowan.github.io/#projects` was reviewed for its hero → career → skills → projects → education → contact narrative. This site uses original styling and components. Repository URLs for Kiddo, School Management, ALISD-Net, Arduino RADAR and certificates returned HTTP 200 during preparation. Split Mate and Matching are linked to their actual Play Store listings. The research publication claims are explicitly CV-reported: DOI, full authors, proceedings and conference locations remain unverified and are omitted. The site makes no research accuracy claims.

## Contact behavior

The form validates required fields and email format, then opens a properly encoded `mailto:` draft in the visitor's email application. The visitor must send the draft. The website never reports a successful submission and does not collect or store form data. Direct email remains available if no mail handler is configured.

## Portfolio images

Preserve the JPG names and folders under `public/images/portfolio/Projet/`. Keep documents outside public. List each gallery in `src/data/project-media.ts` in numeric order with captions and pixel dimensions. The first image (0 when available, otherwise 1) is the clickable project cover. Run `pnpm build` and `pnpm verify` before publishing.
