# Kaviya Senthil Nathan — Portfolio

The selected ivory-and-green research portfolio, built with HTML, CSS, and JavaScript. Fonts, portrait, and résumé are included locally. No installation, build step, API keys, or backend are required.

Site URL after GitHub Pages is enabled: https://kavzaa.github.io/

## Enable GitHub Pages

1. Open https://github.com/kavzaa/kavzaa.github.io/settings/pages while signed in with repository administration access.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Select the **main** branch and **/(root)** folder, then click **Save**.
4. Wait for the **pages build and deployment** run to succeed in the repository's **Actions** tab. Then open https://kavzaa.github.io/.

Future pushes to `main` will automatically update the site. The `.nojekyll` file keeps the site as plain static files. No custom workflow or custom domain setup is needed.

## Preview locally

Open `index.html`, or run this in the repository:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Copy-email support works on localhost and HTTPS.

## Make updates

- **Content, dates, research, contact details:** edit `index.html`. Update the structured Person data in the head when changing affiliations.
- **Design and responsive layouts:** edit `styles.css`; main colors are CSS variables near the top.
- **Portrait:** replace `assets/images/kaviya-senthil-nathan.webp`; update the HTML width and height if dimensions change.
- **Résumé:** replace `assets/Kaviya_Senthil_Nathan_Resume.pdf`, keeping its filename to preserve download links.
- **Interactions:** `script.js` handles mobile navigation, section highlighting, the copyright year, and copying the email. Research details use native HTML and work without JavaScript.

The résumé is the supplied original, including its contact details. The site displays the email and LinkedIn, with the phone number accessible through the downloadable PDF.

## Content and image sources

Reviewed December 17, 2026.

- Supplied résumé: `Kaviya_Senthil_Nathan_Resume.pdf`. Source for education, experience dates, methods, and quantitative accomplishments. Text is adapted for a portfolio; no publications, awards, or findings beyond those supplied are invented.
- Résumé download replaced with the latest PDF supplied on December 21, 2026. Its public filename is preserved so existing download links continue to work.
- [MiKTMC people page](https://www.miktmc.org/people): lists her on the Biomarkers team. Site links use this team directory in place of the individual profile.
- [MiKTMC homepage](https://www.miktmc.org/): current organization name, Michigan Kidney Translational Medicine Center. The résumé uses the earlier “Core” wording.
- [Original portrait](https://cdn.prod.website-files.com/64de5806597e830fa8dce130/69123b4a6730f19f7aca8894_nathan_2025-11_MPHOTO-217.webp): downloaded without image manipulation; the browser crops it responsively. Attribution links to the team directory in the page footer. Portrait rights remain with the original rights holder.
- DM Sans and Source Serif 4: locally hosted Google Fonts under the SIL Open Font License. License notices are included in `assets/fonts`.
- Scientific line illustrations are original decorative schematics, not experimental images or data.

This is a personal portfolio and does not use university or company logos or claim institutional endorsement.

## Verification

Checked in Chromium at widths of 320, 390, 768, 1024, and 1440 pixels. No horizontal overflow, missing images, failed asset requests, or JavaScript errors. Verified the mobile menu, Escape key dismissal, section links, all research expanders, résumé download, email clipboard action, and navigation without JavaScript. Axe-core reported zero automated accessibility violations at desktop and phone widths; this does not replace a complete manual accessibility audit.

The local preview is served from a subdirectory to exercise the same relative paths used by GitHub project Pages. GitHub Pages must be enabled in this repository using the settings above. Publishing steps follow [GitHub's publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
