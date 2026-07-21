# Mariani Migration — Static Practice Clone

A **static practice copy** of the [marianimigration.com](https://marianimigration.com/) homepage so an intern can experiment with features without access to the live WordPress/Elementor codebase.

> This is **not** the live production site. Forms do not submit anywhere. Safe to edit freely.

**Repo:** [github.com/mickeymuzze/Mariani-website](https://github.com/mickeymuzze/Mariani-website)

## Live demo (GitHub Pages)

After enabling Pages (Settings → Pages → Deploy from branch `main` / `/ root`), the site will be at:

`https://mickeymuzze.github.io/Mariani-website/`

## Quick start (local)

1. Open the project folder in Cursor / VS Code.
2. Open `index.html` in a browser  
   **or** run a local server from this folder:

```powershell
# Python
python -m http.server 5500

# or Node (if you have npx)
npx --yes serve .
```

3. Visit `http://localhost:5500`

## Project structure

```
├── index.html          # Homepage markup
├── css/styles.css      # All styles (brand colour: #A2AA90)
├── js/main.js          # Slider, mobile menu, FAQ, form
├── assets/images/      # Logo, hero photos, service icons
└── README.md
```

## Good first features to try

- Add a new service card in the **Our Services** grid
- Build a **points calculator** page and link it from Resources
- Add a sticky **eligibility checker** quiz
- Create an **About** or **Blog** page and wire up the nav
- Improve the contact form (validation, thank-you state)
- Add dark mode or language toggle (Italian / Spanish)

## Notes

- Brand fonts: **Montserrat** (headings) + **Open Sans** (body)
- Accent green: `#A2AA90`
- Images were downloaded from the public live site for local practice only
- Keep the black “LOCAL PRACTICE CLONE” bar so you never confuse this with production
