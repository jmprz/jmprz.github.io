# Implementation record

## Featured project disclosure layout fix

The details disclosure previously lived inside the right column of the featured card grid. Opening it enlarged the shared row; default stretching, a minimum visual height, and auto image margins expanded the green thumbnail surface and centered the image in that space.

The featured card now contains an independent two-column summary and a full-width details panel below it. Summary columns align to the start, the thumbnail has its natural 16:9 frame without minimum height or auto vertical centering, and the complete card has no fixed height or overflow clipping. The panel uses a subtle tonal surface/divider, two-column feature list on desktop, and a single column on mobile. Existing content, images, chips, order, and links are preserved. Accessible native buttons expose aria-expanded/aria-controls with unique IDs, keep keyboard focus, and show a rotating ChevronDown; the existing reduced-motion rule disables the transition.

Changed: `src/components/ProjectCard.tsx`, `src/index.css`, this record; added `src/test/featured-projects.test.tsx`. Typecheck, lint, all 47 tests in four suites, production build, and git diff --check passed. New tests cover both collapsed, LMMS only, WDS only, and both expanded in light/dark theme modes, independent panel placement, preserved image nodes/content/links, and Enter/Space keyboard toggling.

Browser discovery returned no apps or browsers. Actual desktop/mobile geometry, thumbnail dimension invariance, visual spacing, overflow, and rendered theme behavior could not be measured in a browser. DOM tests validate interaction/structure rather than pixel layout. No commit, push, or deployment was performed.

Latest asset refresh: converted all seven replacement root-level PNGs, including the newly supplied COMSA-NOW, into their existing project folders as `overview.webp`. Quality 90, maximum width 1600, source proportions preserved, all PNG originals retained. SeekNFind was unchanged because no replacement PNG was provided. Every converted file was decoded successfully, original file hashes remained unchanged, and the TypeScript/production build passed. README byte counts were refreshed. No application behavior or document configuration changed.

## Current refinement: project thumbnails and complete skill icons

Confirmed the six newly supplied PNGs in `public/images/projects/`, inspected their interfaces, and converted them to real WebP files with the existing temporary Pillow utility. Quality 90, 1920 x 1080 to 1600 x 900, proportional Lanczos resize, no upscaling/cropping/recoloring. Output files were decoded and source SHA-256 values checked to confirm originals were preserved. COMSA-NOW and SeekNFind remain unchanged at 960 x 540; they were not recompressed. README contains the original/optimized byte counts.

```text
public/images/projects/
  lmms-ccs/overview.webp
  wds/overview.webp
  sop-alumni/overview.webp
  petspector/overview.webp
  comsa-tracker/overview.webp
  comsa-now/overview.webp
  fintrack/overview.webp
  seeknfind/overview.webp
```

All eight data paths use `/images/projects/<id>/overview.webp`. All six source PNGs remain at their supplied paths; the build excludes these duplicate root PNGs. Project descriptions, roles, technologies, repository links, resume/certificate configuration, and document behavior were preserved. The newly supplied FinTrack preview is now integrated as requested, superseding the earlier missing-preview note in historical records.

Thumbnails use consistent 16:9 frames with tonal backgrounds and object-fit contain. The featured project number sits outside the image instead of overlaid on its interface. Alt text describes the actual screens, images remain lazy loaded, and genuine failures use the existing fallback. Changing a failed image URL permits a fresh image attempt.

Audited all 32 skills. Added FaJava (react-icons/fa), VscVscode (react-icons/vsc), Network, BrainCircuit, and Workflow (lucide-react). Existing Simple Icons are retained. The shared component accepts React Icons or Lucide components and always renders an aria-hidden, nonfocusable 17px SVG, falling back to CodeXml. Semantic primary/surface contrast is calculated at 5.62:1 light and 10.19:1 dark. No dependencies were added.

Modified files for this refinement: `src/data/projects.ts`, `src/data/skills.ts`, `src/components/ProjectCard.tsx`, `src/components/SkillCategory.tsx`, `src/index.css`, `vite.config.ts`, `src/test/portfolio.test.tsx`, `src/test/credentials.test.tsx`, `README.md`, and `IMPLEMENTATION.md`. Added six optimized WebPs and `src/test/thumbnails-skills.test.tsx`. The temporary conversion utility/report are in ignored `.tools/`. Existing credential tests now isolate fixture configuration and restore the original descriptor instead of assuming user document URLs remain unset; real configuration is untouched.

Validation passed: typecheck, lint, all 38 tests in three suites, production build, git diff --check. A temporary production server returned HTTP 200 with image/webp for every thumbnail; byte counts matched and Pillow decoded every production image at the expected dimensions. Duplicate original PNGs were absent from production; the server was stopped afterward. Main JS is 218.80 kB / 75.94 kB gzip; CSS is 28.82 kB / 6.49 kB gzip.

All six optimized files were visually inspected as standalone images. The UI tool reported no apps or browsers, so actual mobile/desktop viewport, layout, clipping, and rendered theme QA could not be completed. Tests check SVG content and theme-independent markup, not browser visibility or layout. No commit, push, or deployment occurred.

## Current document handling: external Google Drive

Resume and certificate PDFs are now hosted exclusively through externally configured Google Drive file-view URLs. This replaces the local PDF support described in the historical implementation notes below. No actual URLs are available: `profile.resumeGoogleDriveUrl` in `src/data/profile.ts` and each of the three achievement `certificateUrl` fields in `src/data/achievements.ts` remain explicitly undefined.

The resume action is View Resume, with FileText and ArrowUpRight icons, an outlined pill, accessible new-tab label, and noopener/noreferrer. It has no download attribute or unavailable-state button. Both resume and certificate actions use the shared exact-host HTTPS Drive file-view validator. Local paths, other hosts, unsafe URLs, folders, and edit links are rejected. Official credential verification retains independent HTTPS validation. The design, achievement content, themes, layout, and reviewed thumbnail support remain intact.

Removed local PDF glob detection, PDF production copying, obsolete resume CSS, and the two empty local-document directory markers. No original documents or unrelated assets were deleted. Git ignores PDFs and former local document directories; no dependencies were added. README documents sanitization, Anyone with the link / Viewer, the four configuration fields, incognito testing, and Drive version replacement without changing the configured URL.

Modified files for this update: `.gitignore`, `README.md`, `IMPLEMENTATION.md`, `vite.config.ts`, `src/index.css`, `src/data/profile.ts`, `src/data/achievements.ts`, `src/utils/credentials.ts`, `src/sections/Hero.tsx`, `src/components/AchievementCard.tsx`, `src/test/credentials.test.tsx`, and `src/test/portfolio.test.tsx`. Removed markers: `public/resume/.gitkeep`, `public/certificates/.gitkeep`.

Validation: TypeScript type checking, lint, all 26 tests in two suites, and production build passed. Output inspection confirmed no PDFs or local resume/certificate directories. Tests cover valid Drive document URLs, missing/invalid/untrusted URLs, conditional actions, secure new tabs, no resume download attribute, optional verification, and failed thumbnails; no document network requests were made. Actual Drive permissions and document availability remain unverified until real sharing links are provided. Browser visual QA remains unavailable as recorded below. No commit, push, or deployment occurred.

## Certificate and credential enhancement (historical)

Added typed optional issuing organization, score, certificate URL, credential verification URL, and thumbnail fields. References stay in `src/data/achievements.ts`; no attachment or issuer values were invented. Preserved TOPCIT → NASA Space Apps → NDC Breaking Enigma priority. Existing cards render conditional tonal, accessible new-tab actions with Lucide icons and secure link attributes. Official verification is independent of certificate availability.

Local certificate references are checked against actual `public/certificates/**/*.pdf` files at build time. Only absolute HTTPS external viewing/verification URLs are accepted. Thumbnails must exist under `public/images/achievements/`, are lazy loaded, and disappear if loading fails. No original PDF content or external document viewer is embedded. The production asset allowlist now includes the certificate directory. README documents adding sanitized files, confirming issuers, and removing sensitive data from PDFs and previews.

Five credential tests were added, bringing the suite to 14 tests. Type checking, lint, tests, and production build passed for this enhancement. Browser QA remains unavailable as described below. No real certificates or verification URLs were supplied, and no publication occurred.

## Original codebase

Git was clean before editing. A command-local safe.directory override was needed because the sandbox account differs from the owner; global Git settings were not changed.

The CRA app had duplicated project markup in a large tab component, PNG skill icons grouped by array slicing, five font families, a Drive resume link, fixed-width form layout, inconsistent PUBLIC_URL separators, labels without input associations, missing external-link safety attributes, and theme handling that saved system-derived preferences as permanent overrides. Tutorial people data, default CRA tests/metadata, EmailJS, and icon dependencies were unused. Existing deployment used gh-pages with the build directory.

## Changes

Replaced tabs with a semantic scrolling portfolio and sticky navigation. Added responsive menu, active section indication, persistent system/light/dark themes, shaped portrait, olive tonal surfaces, featured project scope disclosures, six secondary project cards, achievements, explicit skill categories, reusable typed components, accessible form states, metadata, and a local resume availability check. Preserved originals while publishing reviewed assets only.

Retained dependencies: React/React DOM 18, Tailwind 3, gh-pages. Added: TypeScript, Vite/React plugin, PostCSS/Autoprefixer, React Icons, Lucide, ESLint/typescript-eslint/hooks rules, Vitest/jsdom, React types. Updated Testing Library and jest-dom. Removed: react-scripts, web-vitals, EmailJS, Heroicons, Remix Icon and obsolete transitive dependencies.

Created: root index.html, tsconfig.json, vite.config.ts, postcss.config.js, eslint.config.js; src/App.tsx, main.tsx, components/, data/, hooks/, sections/, test/, types/; public/favicon.svg, reviewed WebP images, resume directory marker; this record.

Modified: package.json, package-lock.json, .gitignore, tailwind.config.js, src/index.css, README.md.

Removed obsolete code: src/App.js, Tabs.js, Icons.js, Email.js, data.js, utils.js, index.js, App.css, App.test.js, setupTests.js, reportWebVitals.js; public/index.html and default CRA manifest. No original image files were deleted. No commit, push, or deployment occurred.

## Validation

Dependency installation succeeded after regenerating the CRA dependency graph. Type checking and lint passed. Vitest passed 9 tests: content, featured/secondary projects, resume state, repository links, themes/persistence, menu Escape/focus/selection, image fallbacks, contact validation, loading/duplicates, success/reset, HTTP/network failures. All network requests in tests are mocked.

Final clean `npm ci` succeeded (395 packages); typecheck, lint, all 9 tests, and the post-allowlist production build passed. Main JavaScript: 212.30 kB / 73.42 kB gzip; CSS: 27.82 kB / 6.31 kB gzip. The output contains the profile photo and two reviewed WebP screenshots, without legacy thumbnail/icon directories. A temporary production preview returned HTTP 200 for the HTML, favicon, and both screenshots; it was stopped after verification. `git diff --check` and a UTF-8 source check passed. Node type definitions were added for the build configuration.

Calculated contrast for core text/button pairs exceeds 4.5:1 in both themes (light muted text on surface: 5.63:1; dark: 9.47:1). Input borders use the muted token for visible boundaries. This calculation is a token-level check, not a complete rendered accessibility audit.

## Browser QA limitation

The browser tool returned “No browser is available.” Windows automation initialization and retry returned “Computer Use native pipe is unavailable.” No actual screenshots, viewport overflow checks, console checks, or visual accessibility audit were completed. DOM tests do not establish WCAG conformance.

Before publication, inspect widths 320, 375, 768, 1024, 1440, and 1920 px in both themes: scrolling offsets, active links, menu keyboard order/Escape, contrast, focus, reduced motion, image loading, wrapping, and console output. Use mocked contact responses; real messages require approval.

Remaining inputs: public-safe resume; six newer/sanitized screenshots listed in README; LMMS source/status and contribution verification; repository/demo links inaccessible to lookup; live Formspree delivery verification. User-provided achievements remain as supplied, without certificate images or invented awards.
