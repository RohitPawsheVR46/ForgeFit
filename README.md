# ForgeFit

A responsive gym website built with React, Vite, and Tailwind CSS. The page styles use CSS variables and component-level styles to keep the ForgeFit palette consistent across the experience.
Made using AI.

## Pages and sections

- **Home (`/`)**: blurred navigation, theme toggle, hero, Our Story, Training, Membership, Personal Training, and footer.
- **Gym (`/gym`)**: gym photo gallery, theme toggle, and links back to the home page.
- **Theme**: dark and light palettes based on cream `#F0E8CE`, orange `#E95E14`, rust `#C7470E`, deep rust `#681D06`, and near-black `#050201`.
- **Membership**: sample monthly prices are included for demonstration: $39, $69, and $99. Personal training is shown from $45 per session.

## Component structure

Reusable React components live in `src/components`:

- `Navbar.jsx`, `Brand.jsx`, and `ThemeToggle.jsx`
- `Hero.jsx`, `StorySection.jsx`, and `TrainingSection.jsx`
- `MembershipSection.jsx` and `Footer.jsx`
- `GymPage.jsx`

`src/App.jsx` composes the home page and selects the `/gym` page. Shared styles and responsive layouts are in `src/App.css`; palette variables and global defaults are in `src/index.css`.

## Run locally

Install dependencies, then start the Vite development server:

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev      # start local development server
npm run lint     # run ESLint
npm run build    # create production files in dist/
npm run preview  # preview the production build locally
```

Gym photography and fonts are loaded from external services and need an internet connection.
