import { readdir, readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const live = process.argv.includes("--live");
const inventory = JSON.parse(await readFile(path.join(root, ".github/legal-kit/products.json"), "utf8"));
const baseline = JSON.parse(await readFile(path.join(root, ".github/legal-kit/baseline.json"), "utf8"));
const { site, products } = inventory;
const errors = [];
const pages = new Map();

async function discover(directory = root) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && [".git", ".github", "node_modules"].includes(entry.name)) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await discover(full));
    else if (entry.name.endsWith(".html")) found.push(path.relative(root, full).replaceAll("\\", "/"));
  }
  return found;
}

const routeForFile = file => file === "index.html" ? "/" : file.endsWith("/index.html") ? `/${file.slice(0, -10)}` : `/${file}`;
const attr = (html, regex) => html.match(regex)?.[1] ?? "";
const expectedLanguage = file => file.startsWith("en/") ? "en" : "pt-BR";
const publicFiles = await discover();

if (!site.contacts?.privacy) errors.push("site: contato de privacidade ausente");
if (!site.effectiveDate || Number.isNaN(Date.parse(site.effectiveDate))) errors.push("site: data inválida");
if (!site.version) errors.push("site: versão ausente");

for (const file of publicFiles) {
  const html = await readFile(path.join(root, file), "utf8");
  const route = routeForFile(file);
  const lang = attr(html, /<html\s+lang="([^"]+)"/i);
  const canonical = attr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const robots = attr(html, /<meta\s+name="robots"\s+content="([^"]+)"/i).toLowerCase();
  const alternates = Object.fromEntries([...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)].map(match => [match[1], match[2]]));
  pages.set(route, { file, html, lang, canonical, robots, alternates });

  if (lang !== expectedLanguage(file)) errors.push(`${file}: lang esperado ${expectedLanguage(file)}, encontrado ${lang || "ausente"}`);
  if (!/<meta\s+charset="UTF-8"/i.test(html)) errors.push(`${file}: UTF-8 ausente`);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${file}: título ausente`);
  if (file === "404.html") {
    if (!robots.includes("noindex")) errors.push("404.html: deve usar noindex");
  } else {
    if (!canonical.startsWith(`${site.domain}/`)) errors.push(`${file}: canonical ausente ou externo`);
    if (!alternates["pt-BR"] || !alternates.en || !alternates["x-default"]) errors.push(`${file}: hreflang incompleto`);
    if (alternates["x-default"] !== alternates["pt-BR"]) errors.push(`${file}: x-default deve apontar para pt-BR`);
    if (!/class="language-switcher"/i.test(html) || !/>Português<\/a>\s*\|\s*<a[^>]*>English<\/a>/i.test(html)) errors.push(`${file}: seletor de idioma ausente`);
  }
  for (const pattern of [/\{\{[^}]+\}\}/, /\bTODO\b/, /E-MAIL_AQUI/i, /DATA_AQUI/i, /PLACEHOLDER/i]) if (pattern.test(html)) errors.push(`${file}: marcador não resolvido (${pattern})`);
  if (file.startsWith("en/") && /(Centro Jurídico|Política de Privacidade|Termos de Uso|Direitos dos Titulares)/i.test(html)) errors.push(`${file}: navegação principal contém português`);
  if (!file.startsWith("en/") && alternates.en && !alternates.en.startsWith(`${site.domain}/en/`)) errors.push(`${file}: hreflang en aponta para rota incorreta`);
  if (!file.startsWith("en/") && /<html[^>]+lang="en"/i.test(html)) errors.push(`${file}: página portuguesa marcada como inglesa`);

  for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const targetRoute = match[1];
    if (["/css/style.css", "/imagens/favicon.svg"].includes(targetRoute)) continue;
    const targetFile = targetRoute === "/" ? "index.html" : targetRoute.endsWith("/") ? `${targetRoute.slice(1)}index.html` : targetRoute.slice(1);
    try { await stat(path.join(root, targetFile)); } catch { errors.push(`${file}: link interno quebrado ${targetRoute}`); }
  }
}

for (const [route, data] of pages) {
  for (const locale of ["pt-BR", "en"]) {
    const altUrl = data.alternates[locale];
    if (!altUrl?.startsWith(site.domain)) continue;
    const altRoute = altUrl.slice(site.domain.length) || "/";
    const alt = pages.get(altRoute);
    if (!alt) { errors.push(`${data.file}: hreflang aponta para página ausente ${altRoute}`); continue; }
    const ownUrl = `${site.domain}${route}`;
    if (alt.alternates[data.lang] !== ownUrl && data.canonical === ownUrl) errors.push(`${data.file}: hreflang não recíproco com ${alt.file}`);
  }
}

const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push("sitemap.xml: URLs duplicadas");
for (const sitemapUrl of sitemapUrls) {
  const route = sitemapUrl.slice(site.domain.length) || "/";
  const data = pages.get(route);
  if (!data) { errors.push(`sitemap.xml: URL sem página ${sitemapUrl}`); continue; }
  if (data.robots.includes("noindex")) errors.push(`sitemap.xml: página noindex incluída ${sitemapUrl}`);
  if (data.canonical !== sitemapUrl) errors.push(`sitemap.xml: URL não canônica incluída ${sitemapUrl}`);
}
for (const [route, data] of pages) {
  const ownUrl = `${site.domain}${route}`;
  const shouldIndex = !data.robots.includes("noindex") && data.canonical === ownUrl && data.file !== "404.html";
  if (shouldIndex && !sitemapUrls.includes(ownUrl)) errors.push(`${data.file}: página canônica indexável ausente do sitemap`);
  if (!shouldIndex && sitemapUrls.includes(ownUrl)) errors.push(`${data.file}: página não canônica incluída no sitemap`);
}

const contentOwners = new Map();
for (const [route, data] of pages) {
  const text = data.html.replace(/<head>[\s\S]*?<\/head>/i, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const hash = createHash("sha256").update(text).digest("hex");
  const previous = contentOwners.get(hash);
  if (previous && previous.canonical !== data.canonical && previous.canonical === `${site.domain}${previous.route}` && data.canonical === `${site.domain}${route}`) errors.push(`${data.file}: conteúdo duplicado com canonicals concorrentes (${previous.file})`);
  else contentOwners.set(hash, { ...data, route });
}

for (const product of products) {
  if (!product.contacts?.privacy) errors.push(`${product.slug}: contato de privacidade ausente`);
  if (!product.locales?.includes("pt-BR") || !product.locales?.includes("en")) errors.push(`${product.slug}: locales incompletos`);
  if (!product.effectiveDate || Number.isNaN(Date.parse(product.effectiveDate))) errors.push(`${product.slug}: data inválida`);
  if (!product.version) errors.push(`${product.slug}: versão ausente`);
  if (!product.auditDate || !product.auditedServices?.length || !product.publicationRequiresAuditedInventory) errors.push(`${product.slug}: inventário auditado incompleto`);
  for (const locale of product.locales ?? []) for (const document of product.documents ?? []) if (!product.routes?.[locale]?.[document]) errors.push(`${product.slug}: rota ausente para ${locale}/${document}`);
}

for (const [file, expected] of [["CNAME", baseline.cname], ["app-ads.txt", baseline.appAdsLine], ["ads.txt", baseline.adsLine]]) {
  const raw = await readFile(path.join(root, file), "utf8");
  if (raw.trim() !== expected) errors.push(`${file}: conteúdo crítico alterado`);
  const hash = createHash("sha256").update(raw.replace(/\r\n/g, "\n"), "utf8").digest("hex").toUpperCase();
  if (hash !== baseline.sha256[file]) errors.push(`${file}: hash difere da linha de base`);
}

if (live) {
  const checks = new Set(sitemapUrls);
  checks.add(`${site.domain}/`);
  checks.add(`${site.domain}/paginas/`);
  checks.add(`${site.domain}/robots.txt`);
  checks.add(`${site.domain}/sitemap.xml`);
  checks.add(`${site.domain}/app-ads.txt`);
  checks.add(`${site.domain}/ads.txt`);
  for (const target of checks) {
    try {
      const response = await fetch(target, { redirect: "manual", headers: { "cache-control": "no-cache", "user-agent": "danielspalla-legal-validator/1.1" } });
      if (response.status !== 200) errors.push(`${target}: HTTP ${response.status}`);
      const body = await response.text();
      if (target.endsWith(".html") || target.endsWith("/") || target === `${site.domain}/`) {
        if (/coletamos\s+(?:seu\s+)?nome[\s\S]{0,120}e-?mail/i.test(body)) errors.push(`${target}: política antiga detectada`);
        if (!/rel="canonical"/i.test(body)) errors.push(`${target}: canonical ausente na versão publicada`);
      }
    } catch (error) { errors.push(`${target}: falha de rede (${error.message})`); }
  }
}

if (errors.length) {
  console.error(`Validação jurídica falhou com ${errors.length} problema(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Validação jurídica concluída: ${publicFiles.length} páginas, sitemap, hreflang e arquivos críticos verificados${live ? " no domínio público" : ""}.`);
