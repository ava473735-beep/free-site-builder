# Canvas — Free Website Builder

Canvas is a browser-based website builder that lets you customize a responsive one-page site, preview it on desktop or mobile, and download it as a self-contained HTML file. Your edits are saved in your browser. No account, paid plan, build tools, or dependencies are required.

## Try it locally

Open `index.html` in a browser. Edit the fields to see your changes in the live preview, then select **Download site** to save your finished page.

## Publish the builder for free

This repository includes a GitHub Actions workflow to publish Canvas with GitHub Pages:

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push changes to the `main` branch, or run **Deploy to GitHub Pages** from the **Actions** tab.
4. Once the workflow succeeds, your builder will be available at `https://ava473735-beep.github.io/free-site-builder/`.

GitHub Pages is free for public repositories. Hosting the builder does not automatically publish a site someone created in it; download the generated HTML, then publish that file to any static host. To use GitHub Pages, create a public repository for your site, add the downloaded file as `index.html`, and enable Pages for that repository.

## Privacy

The builder has no server or analytics. Site content is kept in the current browser's local storage and is only included in the HTML file when you download it. Links are limited to web, email, telephone, fragment, and relative URLs.
