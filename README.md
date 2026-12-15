# Kyle John Palaca — Personal IT Portfolio

A responsive, minimalist personal portfolio built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` — page content and portfolio sections
- `style.css` — layout, typography, colors, responsive styles, and accessibility states
- `script.js` — mobile navigation, current year, and social/contact link configuration

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local development server, you can use the VS Code **Live Server** extension.

## Personalize before publishing

Open `script.js` and update:

```js
const portfolioContact = {
  email: "your.email@example.com",
  github: "https://github.com/YOUR-USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE"
};
```

Add your real profile photo by replacing the `.portrait-placeholder` element in `index.html` with an image, for example:

```html
<img class="profile-photo" src="assets/profile.jpg" alt="Portrait of Kyle John Palaca">
```

Then add this CSS:

```css
.profile-photo {
  display: block;
  width: 100%;
  height: 420px;
  object-fit: cover;
}
```

Put your image at `assets/profile.jpg`. Only publish contact details and links you are comfortable sharing publicly.

## Deploy with GitHub Pages

1. Create a **public** repository on GitHub, for example `kyle-john-palaca-portfolio`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages settings, usually:
   `https://YOUR-USERNAME.github.io/kyle-john-palaca-portfolio/`

Every time you push changes to the selected branch, GitHub Pages will redeploy the site.

## Alternative: Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect your GitHub account and select this repository.
3. Leave the build command blank and set the publish directory to `.` (the repository root).
4. Deploy the site. Netlify will provide a public URL.

## Before submission checklist

- [ ] Replace the sample email with your real contact email.
- [ ] Add your GitHub and LinkedIn profile URLs.
- [ ] Replace the photo placeholder if you want to show a profile photo.
- [ ] Add real source-code/demo links for projects when available.
- [ ] Verify all project descriptions accurately reflect your own work.
- [ ] Test the navigation and layout on a phone and desktop.
- [ ] Confirm the repository is public and the deployed URL works.
- [ ] Keep passwords, API keys, and `.env` files out of the public repository.

## Academic integrity note

This portfolio only describes the two projects supplied for this build: an Arduino sensor-based prototype and an HTML/CSS profile-card activity. The Arduino project is identified as a prototype in progress; do not describe it as a completed or fully working system unless that is accurate. Update the descriptions with your own implementation details before submission.
