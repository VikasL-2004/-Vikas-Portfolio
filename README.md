# Vikas Lagad Portfolio

A responsive React portfolio built with Vite and Tailwind CSS.

## Quick start

1. Use Node.js 22 and pnpm 10.34.3 (`mise install` reads the versions in `.mise.toml`).
2. Install dependencies: `pnpm install`.
3. Start the development server: `pnpm dev`.
4. Open the local URL printed by Vite.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the local development server. |
| `pnpm run build` | Create the production site in `dist/`. |
| `pnpm run preview` | Preview the existing production build locally. |
| `pnpm run format` | Format project files with Oxfmt. |
| `node --test tests/safeLinks.test.js` | Run the link-validation tests. |
| `pnpm audit` | Check installed dependencies for known advisories. |

## Instructions

### 1. Update portfolio content

Edit [`src/portfolioData.js`](src/portfolioData.js) to change the profile, contact details, skills, education, projects, certifications, résumé path, and other portfolio content. Contact details and résumé files are public on a deployed site; publish only information you are comfortable sharing.

### 2. Update pages and components

Page layouts are in [`src/pages/`](src/pages/), shared UI is in [`src/components/`](src/components/), and navigation and routes are in [`src/Router.jsx`](src/Router.jsx). The main routes are `/`, `/work`, `/about`, `/resume`, and `/contact`.

### 3. Manage images and résumé files

Vite copies files from `public/` to the root of `dist/`. For example, `public/Vikas_Resume.pdf` is served at `/Vikas_Resume.pdf`. Files left in `public/` are publicly downloadable, even if the UI does not link to them. `.gitignore` does not stop Vite from copying them.

The home page requests the portrait at `/Port3.jpeg`; put that image in `public/Port3.jpeg` so it is included in production builds. Before publishing, remove unused or private files from `public/`, including `sample-resume.pdf` and the empty `Photo.png` if they are not intended to be public.

### 4. Test and build

Run the link tests with `node --test tests/safeLinks.test.js`, then create a production build with `pnpm run build`. The `dist/` folder is generated output; do not edit it directly. Run `pnpm run preview` after building to check the production version locally.

### 5. Publish the site

Deploy the contents of `dist/` to a static host over HTTPS. Configure the host to serve `index.html` for direct visits to app routes such as `/about` and `/resume`. Configure response security headers in the hosting platform if available.

The dev and preview servers bind to loopback by default. Set `FIGMA_DEV_SERVER_HOST` only when a trusted preview environment needs network access. The Figma site configuration in [`.figma/make/site.json`](.figma/make/site.json) currently disables search indexing; change `robots.index` if you want search engines to index the published site.

### 6. Keep Figma Make configuration

The [`.figma/make/`](.figma/make/) directory contains scripts and configuration used by Figma Make and Code Layers to install, run, format, and publish the project. Keep these files if you use those tools.






*****************edit  on   work******************************************************************************
#### Add or edit a project

Edit the `projects` array in [`src/portfolioData.js`](src/portfolioData.js). Each project has an `id`, `name`, `category`, `accent`, `tags`, `description`, and `detail`.

- Update `name`, `tags`, `description`, and `detail` to change the card and its details dialog.
- Use `Web Apps` or `UI Concepts` for `category`; those are the available filters.
- Give every project a unique `id`. The `accent` value is the project category’s color.

To add a project, copy an existing object in the array, replace its values, and save. It will appear automatically in the project list.

#### Change a project’s preview artwork

The `orbit`, `studio`, and `focus` previews are inline SVGs in [`src/pages/PortfolioPage.jsx`](src/pages/PortfolioPage.jsx), inside `ProjectArtwork`.

Other project IDs use [`src/components/TemplateArtwork.jsx`](src/components/TemplateArtwork.jsx). To customize one, add its colors and title to `themes`, then add its layout to `TemplateLayout`. For a fully custom SVG, add the project ID and artwork branch in `ProjectArtwork`.

Run `pnpm dev` to check your changes, then `pnpm run build` to verify the production build.