import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicFiles = [
  "index.html",
  "paginas/index.html",
  "legal/index.html",
  "legal/privacidade.html",
  "legal/termos.html",
  "legal/cookies.html",
  "legal/direitos-dos-titulares.html",
  "apps/papum/privacidade.html",
  "apps/papum/termos.html",
  "apps/papum/exclusao-de-dados.html"
];
const errors = [];
const contents = new Map();

for (const file of publicFiles) {
  const full = path.join(root, file);
  let html = "";
  try { html = await readFile(full, "utf8"); } catch { errors.push(`${file}: arquivo ausente`); continue; }
  contents.set(file, html);
  for (const pattern of [/\{\{[^}]+\}\}/, /\bTODO\b/, /E-MAIL_AQUI/i, /DATA_AQUI/i]) {
    if (pattern.test(html)) errors.push(`${file}: marcador não resolvido (${pattern})`);
  }
  if (!/<html\s+lang="pt-BR"/i.test(html)) errors.push(`${file}: lang pt-BR ausente`);
  if (!/<meta\s+charset="UTF-8"/i.test(html)) errors.push(`${file}: UTF-8 ausente`);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${file}: título ausente`);
  if (!/suporte@papumchat\.com/i.test(html)) errors.push(`${file}: contato público ausente`);

  for (const match of html.matchAll(/href="(\/[^"#?]+)"/g)) {
    let target = match[1];
    if (target === "/") target = "/index.html";
    if (target.endsWith("/")) target += "index.html";
    if (!path.extname(target)) continue;
    const targetPath = path.join(root, target.replace(/^\//, ""));
    try { await stat(targetPath); } catch { errors.push(`${file}: link interno quebrado ${match[1]}`); }
  }
}

for (const file of ["index.html", "legal/privacidade.html", "apps/papum/privacidade.html"]) {
  const html = contents.get(file) || "";
  if (!/17 de julho de 2026/i.test(html)) errors.push(`${file}: data da política ausente`);
  if (!/Versão:<\/strong>\s*1\.0/i.test(html)) errors.push(`${file}: versão da política ausente`);
}
for (const file of ["index.html", "apps/papum/privacidade.html"]) {
  const html = contents.get(file) || "";
  if (/não coletamos nenhum dado/i.test(html) && /AdMob/i.test(html)) errors.push(`${file}: contradição entre ausência de coleta e AdMob`);
  if (!/Google AdMob/i.test(html)) errors.push(`${file}: SDK de anúncios não divulgado`);
  if (!/Google Play/i.test(html)) errors.push(`${file}: compras/assinaturas não divulgadas`);
}

const products = JSON.parse(await readFile(path.join(root, ".github/legal-kit/products.json"), "utf8"));
for (const product of products.products) {
  if (!product.privacyContact) errors.push(`${product.slug}: produto sem contato`);
  if (product.accounts && !product.deletionUrl) errors.push(`${product.slug}: contas sem URL de exclusão`);
  if (product.ads && !product.privacyUrl) errors.push(`${product.slug}: anúncios sem política`);
}

const baseline = JSON.parse(await readFile(path.join(root, ".github/legal-kit/baseline.json"), "utf8"));
for (const [file, expected] of [["CNAME", baseline.cname], ["app-ads.txt", baseline.appAdsLine], ["ads.txt", baseline.adsLine]]) {
  const raw = await readFile(path.join(root, file), "utf8");
  const actual = raw.trim();
  if (actual !== expected) errors.push(`${file}: conteúdo crítico alterado`);
  const normalized = raw.replace(/\r\n/g, "\n");
  const hash = createHash("sha256").update(normalized, "utf8").digest("hex").toUpperCase();
  if (hash !== baseline.sha256[file]) errors.push(`${file}: hash difere da linha de base`);
}

if (errors.length) {
  console.error(`Validação jurídica falhou com ${errors.length} problema(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Validação jurídica concluída: ${publicFiles.length} páginas e arquivos críticos verificados.`);
