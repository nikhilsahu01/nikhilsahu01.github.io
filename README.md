# Nikhil Sahu Portfolio

A responsive, dependency-free HTML/CSS/JavaScript website. All 14 app screenshots, a portrait shown in the top introduction, and the resume are included locally. No packages, API keys, database, CDN or build step required.

## Project structure
- `dist/index.html`: navigation, introduction, biography, experience and contact
- `dist/css/style.css`: visual theme, responsive layout and animations
- `dist/js/data.js`: editable project data, screenshots, features and skills
- `dist/js/main.js`: reusable project/skill rendering, modal gallery, navigation and contact form
- `dist/assets/`: optimized images, favicon and resume PDF

## Run locally
1. Extract this ZIP and open the folder in VS Code.
2. From its terminal, run `python -m http.server 8000 --directory dist`.
3. Open http://localhost:8000 in your browser. Or serve the dist folder using the Live Server VS Code extension.

Use a local web server (rather than double-clicking index.html) because the JavaScript uses ES modules.

## Edit
- Replace assets/profile.webp and assets/Nikhil-Sahu-Resume.pdf with updated files.
- Change project descriptions, screenshot lists and skill categories in js/data.js.
- Edit headings, contact details, biography and experience in index.html.
- Edit CSS custom properties at the top of css/style.css to change theme colors.
- To add a project, append an entry to the projects array and store its images under assets with matching id and sequence number.

## Deploy
- Static hosting: upload the **contents of dist/** to your static host's publishing directory (e.g. manual upload to Netlify, Cloudflare Pages static asset upload, or a hosting provider's public_html).
- GitHub Pages: create a repository, place the contents of dist at the repository root, and configure Pages to publish from the root of your chosen branch. All assets and links use relative paths.
- For a custom domain, configure it with your host and follow that host's DNS instructions.
- No server runtime or build command is required. Entry point: index.html.

## Contact mechanism
The form opens the visitor's email application with a draft; it does not submit to a backend and stores no data. WhatsApp opens the conversation for the listed phone number. The resume downloads directly. Review the contact information and resume before public deployment, because they contain your personal contact details.

Project claims and resume figures are based on supplied materials. Screenshots have been optimized and account-specific contact details and address information obscured. Third-party app branding belongs to its respective owners.
# nikhilsahu01.github.io
