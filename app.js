const starterSite = {
  siteName: "the good studio",
  eyebrow: "A LITTLE STUDIO WITH BIG IDEAS",
  headline: "Good things happen when we make things.",
  description: "We help thoughtful people and ambitious little businesses bring their ideas to life. A small, independent creative studio for a world that could use a little more good.",
  buttonText: "Come say hello",
  buttonLink: "mailto:hello@example.com",
  accent: "#b7d46b",
  font: "Manrope"
};

const storageKey = "canvas-site-builder-v1";
const form = document.querySelector("#site-form");
const preview = document.querySelector("#site-preview");
const status = document.querySelector("#save-status");
const fields = Object.fromEntries([...form.elements].filter((element) => element.name).map((element) => [element.name, element]));

function readSite() {
  return Object.fromEntries(Object.keys(starterSite).map((key) => [key, fields[key].value]));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeLink(value) {
  const link = value.trim();
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(link) || (link.startsWith("/") && !link.startsWith("//") && !link.includes("\\"))) {
    return link;
  }
  return "#";
}

function siteMarkup(site) {
  const name = escapeHtml(site.siteName.trim() || starterSite.siteName);
  const eyebrow = escapeHtml(site.eyebrow.trim());
  const headline = escapeHtml(site.headline.trim() || starterSite.headline);
  const description = escapeHtml(site.description.trim());
  const buttonText = escapeHtml(site.buttonText.trim() || starterSite.buttonText);
  const link = escapeHtml(safeLink(site.buttonLink || starterSite.buttonLink));
  const accent = /^#[\da-f]{6}$/i.test(site.accent) ? site.accent : starterSite.accent;
  const font = ["Manrope", "Georgia", "Arial"].includes(site.font) ? site.font : starterSite.font;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f5">
  <meta name="description" content="${description}">
  <title>${name}</title>
  <style>
    :root { color-scheme: light; --accent: ${accent}; --ink: #23251f; --paper: #faf9f5; font-family: ${font === "Georgia" ? "Georgia, serif" : font === "Arial" ? "Arial, sans-serif" : "'Manrope', Arial, sans-serif"}; }
    * { box-sizing: border-box; }
    body { margin: 0; color: var(--ink); background: var(--paper); }
    .site-header { width: min(1120px, calc(100% - 64px)); height: 82px; margin: auto; display: flex; align-items: center; justify-content: space-between; }
    .site-name { font-size: 16px; font-weight: 800; letter-spacing: -.5px; text-decoration: none; color: inherit; }
    .header-link { font-size: 12px; font-weight: 600; text-decoration: none; color: inherit; border-bottom: 1px solid var(--accent); padding-bottom: 3px; }
    .hero { width: min(1120px, calc(100% - 64px)); min-height: min(700px, calc(100vh - 82px)); margin: auto; display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; gap: 7%; padding: 42px 0 90px; }
    .hero-copy { max-width: 650px; }
    .eyebrow { display: inline-flex; align-items: center; gap: 9px; color: #75796d; font-size: 10px; font-weight: 700; letter-spacing: 1.7px; }
    .eyebrow::before { content: ""; width: 21px; height: 2px; background: var(--accent); }
    h1 { font-size: clamp(42px, 6vw, 78px); line-height: 1.07; letter-spacing: -.065em; margin: 23px 0 22px; font-weight: 700; }
    .description { max-width: 455px; color: #73756d; font-size: 15px; line-height: 1.8; margin: 0; }
    .cta { display: inline-flex; align-items: center; gap: 18px; margin-top: 34px; padding: 15px 19px; background: var(--ink); color: #fff; border-radius: 4px; font-size: 12px; font-weight: 600; text-decoration: none; transition: transform .2s, background .2s; }
    .cta:hover { transform: translateY(-2px); background: #42463b; }
    .cta span { color: var(--accent); font-size: 17px; line-height: 10px; }
    .art { position: relative; min-height: 370px; aspect-ratio: 1 / 1.08; display: grid; place-items: center; }
    .art-circle { position: absolute; width: 82%; aspect-ratio: 1; border-radius: 50%; background: var(--accent); opacity: .75; }
    .art-orbit { position: absolute; width: 103%; aspect-ratio: 1; border-radius: 50%; border: 1px solid #30342b24; transform: rotate(-28deg) scaleY(.66); }
    .art-orbit::after { content: ""; position: absolute; right: 12%; top: 20%; width: 12px; height: 12px; border-radius: 50%; background: #d09b79; }
    .art-card { position: relative; z-index: 1; width: 60%; aspect-ratio: .79; padding: 20px; background: #f7f4e9; border-radius: 48% 48% 5px 5px; box-shadow: 0 18px 55px #4c503018; display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; }
    .art-sun { position: absolute; top: 16%; left: 50%; width: 55%; aspect-ratio: 1; transform: translateX(-50%); border-radius: 50%; background: #edbd8c; }
    .art-swoop { position: absolute; top: 39%; left: -10%; width: 120%; height: 60%; background: #344c43; border-radius: 48% 50% 0 0; transform: rotate(-16deg); }
    .art-swoop::after { content: ""; position: absolute; width: 80%; height: 100%; top: -25%; right: -15%; background: #748775; border-radius: 50%; transform: rotate(20deg); }
    .art-label { position: relative; z-index: 2; padding: 10px 11px; background: #f7f4e9ed; border-radius: 3px; color: #596454; font-size: 7px; letter-spacing: 1.4px; text-align: center; }
    .site-footer { width: min(1120px, calc(100% - 64px)); margin: auto; padding: 20px 0 28px; color: #96978f; border-top: 1px solid #eae9e2; display: flex; justify-content: space-between; gap: 15px; font-size: 10px; }
    @media (max-width: 700px) { .site-header { width: calc(100% - 40px); height: 67px; } .hero { width: calc(100% - 40px); min-height: auto; grid-template-columns: 1fr; gap: 34px; padding: 58px 0 55px; } h1 { font-size: clamp(43px, 12vw, 66px); } .description { font-size: 14px; } .art { width: min(100%, 390px); min-height: 0; margin: 0 auto; } .site-footer { width: calc(100% - 40px); } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; } }
  </style>
</head>
<body>
  <header class="site-header"><a class="site-name" href="#">${name}</a><a class="header-link" href="${link}">Let's connect ↗</a></header>
  <main class="hero">
    <div class="hero-copy"><div class="eyebrow">${eyebrow}</div><h1>${headline}</h1><p class="description">${description}</p><a class="cta" href="${link}">${buttonText}<span aria-hidden="true">↗</span></a></div>
    <div class="art" aria-hidden="true"><div class="art-orbit"></div><div class="art-circle"></div><div class="art-card"><div class="art-sun"></div><div class="art-swoop"></div><div class="art-label">A LITTLE MORE GOOD</div></div></div>
  </main>
  <footer class="site-footer"><span>Made with care by ${name}</span><span>© ${new Date().getFullYear()}</span></footer>
</body>
</html>`;
}

function render() {
  const site = readSite();
  preview.srcdoc = siteMarkup(site);
  fields.accent.value = /^#[\da-f]{6}$/i.test(site.accent) ? site.accent : starterSite.accent;
  document.querySelector("#accent-value").textContent = fields.accent.value.toUpperCase();
  try {
    localStorage.setItem(storageKey, JSON.stringify(site));
    status.textContent = "Saved on this device";
  } catch (error) {
    status.textContent = "Changes stay in this tab";
  }
}

function restoreSite() {
  let savedSite = {};
  try {
    savedSite = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch (error) {
    savedSite = {};
  }
  for (const [key, value] of Object.entries(starterSite)) {
    fields[key].value = typeof savedSite[key] === "string" ? savedSite[key] : value;
  }
  render();
}

form.addEventListener("input", render);
form.addEventListener("change", render);

document.querySelectorAll(".device-button").forEach((button) => {
  button.addEventListener("click", () => {
    const mobile = button.dataset.size === "mobile";
    document.querySelector("#browser-frame").classList.toggle("mobile", mobile);
    document.querySelectorAll(".device-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });
});

document.querySelector("#download-button").addEventListener("click", () => {
  const file = new Blob([siteMarkup(readSite())], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${(fields.siteName.value.trim() || "my-site").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-site"}.html`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.querySelector("#reset-button").addEventListener("click", () => {
  for (const [key, value] of Object.entries(starterSite)) {
    fields[key].value = value;
  }
  render();
});

restoreSite();
