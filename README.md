# Nikhil Prajith Kumar — Portfolio

A responsive portfolio built with Next.js, React, TypeScript, real project captures, and custom CSS illustrations. Project descriptions were checked against the public repositories.

The OpenBoard and CollabBook cards use captures of their public demos. The fieldFrenzy card uses a capture from a local build of its public source. CollabBook's deployed preview is branded “GroupWork” and displays sample content. Films and CardShare keep illustrative artwork because the former requires a TMDB API key and the latter's old walkthrough is unavailable.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run build` creates a static site in `out/`.

## Publish with GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. The included [deploy workflow](.github/workflows/deploy.yml) builds and publishes the site on every push to `main`. You can also run it manually from **Actions**.

The build automatically uses the repository name as its base path for a project Pages URL. If the repository is named `NikhilPrajith.github.io`, it builds for the domain root instead.

## Edit content

Project data and links live in [`src/data/projects.ts`](src/data/projects.ts). Page copy and interactions live in [`src/components/Portfolio.tsx`](src/components/Portfolio.tsx). The illustration markup lives in [`src/components/ProjectVisuals.tsx`](src/components/ProjectVisuals.tsx), with layout and visual styling in [`src/app/globals.css`](src/app/globals.css).
