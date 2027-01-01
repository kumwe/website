# Kumwe website

[![Pull request CI](https://github.com/kumwe/website/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/kumwe/website/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/kumwe/website/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/kumwe/website/actions/workflows/deploy-pages.yml)
[![Source version](https://img.shields.io/github/package-json/v/kumwe/website?label=source%20version)](package.json)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22.12.0-339933)](package.json)
[![License](https://img.shields.io/github/license/kumwe/website)](LICENSE)

The public website for [Kumwe](https://www.kumwe.net/), an open-source CMS and business application platform.

The site is a fully static [Astro](https://astro.build/) build for GitHub Pages. Its home page uses a progressively enhanced Three.js scene: Earth, a highlighted Namibia, twinkling stars, a breathing atmosphere, four satellites and an ISS-like station share one depth-tested 3D space. Orbiters pass naturally behind Earth and reappear in front. Reduced motion keeps the scene still. Visitors using Save-Data, a slow 2G connection or a browser without WebGL 2 see a photographic fallback.

## Relationship to Core

This repository publishes the public ecosystem website. It does not run Kumwe Core, own application data or authorization, or distribute a Composer package. Product claims and package links must reflect the owning repository's released behavior. The source version in `package.json` identifies this private build project; it is not a published npm package.

## Technology

- Astro static generation with real file-based routes
- Direct Three.js rendering for the orbital hero
- System-aware light and dark themes with a saved visitor override
- Typed `en-GB` source catalogue and locale registry prepared for future translations
- Vitest unit tests, Playwright browser tests and axe accessibility checks
- GitHub Actions CI and GitHub Pages deployment

The production build separates Three.js core, the WebGL renderer and Kumwe's orbital scene so browsers can reuse the library files across scene updates. Only the home page preloads the two library modules. The browser tests check that the preloads match the scene's imports and each minified file stays within 500 kB. When upgrading Three.js, check the module paths in [astro.config.mjs](astro.config.mjs) if the build reports a missing bundle.

## Local development

Node.js 24 is recommended; the supported minimum is Node.js 22.12.

```sh
npm ci
npm run dev
```

Useful commands:

```sh
npm run format:check
npm audit --audit-level=high
npm run lint
npm run check
npm run test
npm run build
npm run test:e2e
npm run qa
```

## Routes

- `/` — ecosystem overview and orbital hero
- `/platform/` — Kumwe App and core platform
- `/studio/` — try the editable Studio page and learn how to save and preview in Kumwe App
- `/extensions/` — signed extension model and SDK
- `/clients/` — Dart SDK development and native Flutter client plan
- `/packages/` — published packages and directory
- `/roadmap/` — evidence-based delivery trajectory
- `/open-source/` — contribution, licensing and stewardship

Check project labels in `src/data/repositories.ts` and copy in `src/i18n/en-GB.ts` against [App releases](https://github.com/kumwe/app/releases), the [Studio host guide](https://github.com/kumwe/app/blob/master/docs/studio-composition-authoring.md), the [App dependency lock](https://github.com/kumwe/app/blob/master/composer.lock) and each project’s published releases. Check the App and Studio stages independently. Keep release candidates, betas, development builds and planned clients distinct. The releases link lists published builds, including prereleases.

## Studio playground

**Try Studio** on the home page opens [studio.kumwe.net](https://studio.kumwe.net/). **Open Studio playground** on the Studio page opens the [editable Studio example](https://studio.kumwe.net/?demo=studio). Change the text, move a block and check the draft preview. Use **Download project JSON** before leaving to keep a copy. The playground works in the browser and edits never publish to this website.

The [playground repository](https://github.com/kumwe/studio-playground) owns the examples, editor release checks and deployment. Keep its canonical base URL in `src/data/site.ts` and the selected example in `src/data/pages.ts`. The website links directly to the playground and has no Studio runtime dependency. See [the integration guide](https://studio.kumwe.net/guides/integrate/) for embedding Studio in another application.

## Localisation

`en-GB` is the source locale and the only catalogue currently shipped. Locale metadata is already defined for the full Version 2 language plan:

`en-GB`, `en-US`, `af`, `de`, `he`, `ar`, `es`, `pt-BR`, `zh-Hans`.

Arabic and Hebrew are marked right-to-left. Planned languages appear as status information, not selectable translations. To add a translation:

1. create a catalogue matching `WebsiteMessagesShape` in `src/i18n/`;
2. add it to the catalogue registry in `src/i18n/index.ts`;
3. move its locale from planned to shipped;
4. generate the corresponding static locale routes and `hreflang` entries;
5. run the full QA suite in both text directions where applicable.

## Deployment and custom domain

Pull requests run `.github/workflows/ci.yml` with Node 24. Pushes to `main` and manual deployments from `main` run the same checks through `.github/workflows/deploy-pages.yml`. Dependency audits report all findings and fail on high or critical severity. Pages publishes the exact `dist/` build that passed the browser and accessibility tests. Only the deployment job has Pages write permission. The repository Pages source must be set to **GitHub Actions**.

The configured canonical domain is `www.kumwe.net`, recorded in `public/CNAME`. The GitHub Pages repository setting remains authoritative for an Actions deployment. To configure or change the domain:

1. verify `kumwe.net` in the Kumwe GitHub organisation;
2. configure `www.kumwe.net` as this repository's Pages custom domain;
3. point the `www` CNAME to `kumwe.github.io`;
4. confirm the Pages deployment and DNS check;
5. enable HTTPS enforcement;
6. complete any DNS cutover only after the deployment is verified.

Keep the current site available while validating a replacement deployment and its domain ownership.

## Licensing and brand

Website code is licensed under the [Apache License 2.0](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for bundled asset notices.

Copyright © 2022–2026 Vast Development Method Trading Pty Ltd.

The Kumwe name and logos are not part of the code licence. Each repository in the broader ecosystem is governed by the licence published with that repository.
