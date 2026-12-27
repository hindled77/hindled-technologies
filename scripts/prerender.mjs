// Runs after `vite build`: writes one HTML file per route with its own meta tags,
// structured data and readable content, for crawlers that do not run JavaScript.
// React replaces the #root content when the app loads.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createServer } from "vite";

const SITE = "https://www.hindled.in";
const seo = JSON.parse(readFileSync("src/seo.json", "utf8"));

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true, include: [] } });
const { catalogue, solutionApplications, leadershipTeam } = await vite.ssrLoadModule("/src/assets/products.ts");
const { faqs } = await vite.ssrLoadModule("/src/assets/faqs.ts");
await vite.close();

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;

const faqText = faqs.map((f) => ({ q: f.q ?? f.question, a: f.a ?? f.answer }));
if (faqText.some((f) => !f.q || !f.a)) throw new Error("prerender: unexpected FAQ shape");

const productsFor = (app) =>
  app.matchingSlugs.map((slug) => catalogue.find((c) => c.slug === slug)).filter(Boolean);
const productList = (items) => list(items.map((p) => `<strong>${esc(p.name)}</strong>: ${esc(p.tagline)}`));
const categories = list(
  solutionApplications.map((a) => `${link(`/products/${a.id}`, a.title)}: ${esc(a.description)}`),
);

const pages = {
  "/": {
    h1: "HINDLED Technologies (Hind LED): Solar and LED Lighting Solutions in India",
    body: `<h2>Lighting categories</h2>${categories}<h2>Frequently asked questions</h2>${faqText
      .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
      .join("")}`,
  },
  "/products": { h1: "HINDLED lighting products", body: `${categories}<h2>All products</h2>${productList(catalogue)}` },
  "/applications": { h1: "Lighting applications", body: categories },
  "/technology": { h1: "HINDLED lighting technology and engineering", body: categories },
  "/about": {
    h1: "About HINDLED Technologies India Pvt. Ltd.",
    body: `<h2>Leadership</h2>${list(leadershipTeam.map((m) => `<strong>${esc(m.name)}</strong>, ${esc(m.title)}. ${esc(m.bio)}`))}`,
  },
  "/contact": {
    h1: "Contact HINDLED Technologies",
    body: `<p>B-302, Plot No.95, Maurya Apartment, Patparganj, New Delhi 110092, India</p>
<p>Phone: ${link("tel:+919560621310", "+91 9560621310")}. Technical support: ${link("tel:+918860410310", "+91 8860410310")}. Email: ${link("mailto:hindled77@gmail.com", "hindled77@gmail.com")}</p>`,
  },
};

for (const app of solutionApplications) {
  const path = `/products/${app.id}`;
  seo[path] = { title: `${app.title} | HINDLED (Hind LED)`, description: app.description };
  pages[path] = {
    h1: app.title,
    body: `<p>${esc(app.subtitle)}. ${esc(app.description)}</p>${productList(productsFor(app))}`,
  };
}

const nav = [["/", "Home"], ["/products", "Products"], ["/applications", "Applications"], ["/technology", "Technology"], ["/about", "About"], ["/contact", "Contact"]]
  .map(([h, t]) => link(h, t))
  .join(" · ");

const template = readFileSync("dist/index.html", "utf8");

// Fail the build if a tag we expect to rewrite is missing from index.html.
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found`);
  return html.replace(pattern, (_m, start, end) => start + value + end);
};

for (const [path, page] of Object.entries(pages)) {
  const { title, description } = seo[path];
  const url = SITE + path;
  const graph = [{ "@type": "WebPage", "@id": url, url, name: title, description, isPartOf: { "@id": `${SITE}/#website` } }];
  if (path === "/") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqText.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    });
  }

  let html = template;
  html = swap(html, /(<title>)[\s\S]*?(<\/title>)/, esc(title));
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, esc(description));
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, esc(title));
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, esc(description));
  html = swap(html, /(<meta name="twitter:title" content=")[^"]*(")/, esc(title));
  html = swap(html, /(<meta name="twitter:description" content=")[^"]*(")/, esc(description));
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  html = swap(html, /()(<\/head>)/, `<script type="application/ld+json">${ld}</script>\n`);
  html = swap(
    html,
    /(<div id="root">)(<\/div>)/,
    `<div style="max-width:760px;margin:0 auto;padding:32px 20px;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.6"><nav>${nav}</nav><h1>${esc(page.h1)}</h1><p>${esc(description)}</p>${page.body}</div>`,
  );

  const dir = path === "/" ? "dist" : `dist${path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}
console.log(`prerendered ${Object.keys(pages).length} pages`);
