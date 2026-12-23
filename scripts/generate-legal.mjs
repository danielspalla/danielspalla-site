import { worldsHome, worldsDocument } from "./pequenos-mundos.mjs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { toybellionPages } from "./toybellion.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inventory = JSON.parse(await readFile(path.join(root, ".github/legal-kit/products.json"), "utf8"));
const partiesInventory = JSON.parse(await readFile(path.join(root, ".github/legal-kit/third-parties.json"), "utf8"));
const { site, products } = inventory;
// BubbleScape already has standalone, hand-authored policies. Keep them in the
// directory and sitemap without regenerating their text from another product.
const bubble = ["/apps/bubblescape/privacidade.html", "/en/apps/bubblescape/privacy.html"];

if (!Array.isArray(products) || !products.length) throw new Error("Nenhum produto auditado foi configurado.");
for (const product of products) {
  if (!product.publicationRequiresAuditedInventory || !product.auditDate || !product.auditedServices?.length) {
    throw new Error(`${product.slug}: publicação bloqueada sem inventário auditado.`);
  }
}

const copy = {
  "pt-BR": {
    date: date => new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`)),
    updated: "Última atualização", version: "Versão", skip: "Ir para o conteúdo", language: "Idioma",
    owner: "Responsável", contact: "Contato", legalCenter: "Centro Jurídico", sitePrivacy: "Privacidade do site",
    siteTerms: "Termos gerais", cookies: "Cookies", rights: "Direitos dos Titulares", privacy: "Política de Privacidade",
    terms: "Termos de Uso", deletion: "Exclusão de Dados", productDocuments: "Documentos específicos do aplicativo Android.",
    technicalNote: "Documentação técnica e informativa. Não representa promessa de conformidade jurídica absoluta.",
    centerSubtitle: "Privacidade, termos e direitos para cada produto", siteLabel: "Site", rightsBlurb: "Como exercer direitos de proteção de dados.",
    navLabel: "Navegação jurídica", pt: "Português", en: "English"
  },
  en: {
    date: date => new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`)),
    updated: "Last updated", version: "Version", skip: "Skip to content", language: "Language",
    owner: "Controller", contact: "Contact", legalCenter: "Legal Center", sitePrivacy: "Website Privacy",
    siteTerms: "General Terms", cookies: "Cookies", rights: "Data Subject Rights", privacy: "Privacy Policy",
    terms: "Terms of Use", deletion: "Data Deletion", productDocuments: "Documents specific to the Android application.",
    technicalNote: "Technical and informational documentation. It is not a promise of absolute legal compliance.",
    centerSubtitle: "Privacy, terms and rights for each product", siteLabel: "Website", rightsBlurb: "How to exercise data protection rights.",
    navLabel: "Legal navigation", pt: "Português", en: "English"
  }
};

const sitePairs = [
  ["legalCenter", "legalCenter"], ["sitePrivacy", "sitePrivacy"], ["siteTerms", "siteTerms"],
  ["cookies", "cookies"], ["rights", "rights"]
];
const productPairs = [["privacy", "privacy"], ["terms", "terms"], ["deletion", "deletion"]];
const url = route => `${site.domain}${route}`;
const fileFromRoute = route => route === "/" ? "index.html" : `${route.replace(/^\//, "")}${route.endsWith("/") ? "index.html" : ""}`;
const productParties = product => partiesInventory.thirdParties.filter(item => item.products.includes(product.slug));

function alternateFor(route, locale, product) {
  const other = locale === "pt-BR" ? "en" : "pt-BR";
  for (const [ptKey, enKey] of sitePairs) {
    const key = locale === "pt-BR" ? ptKey : enKey;
    if (site.routes[locale][key] === route) return site.routes[other][other === "pt-BR" ? ptKey : enKey];
  }
  if (product) {
    for (const [ptKey, enKey] of productPairs) {
      const key = locale === "pt-BR" ? ptKey : enKey;
      if (product.routes[locale][key] === route) return product.routes[other][other === "pt-BR" ? ptKey : enKey];
    }
  }
  return site.routes[other].legalCenter;
}

function nav(locale, current, product) {
  const t = copy[locale];
  const sr = site.routes[locale];
  const pr = product?.routes?.[locale];
  const items = [[sr.legalCenter, t.legalCenter]];
  if (product?.slug === "pequenos-mundos") items.push([pr.home, product.name], [pr.privacy, t.privacy], [pr.deletion, t.deletion]);
  else if (product) items.push([pr.privacy, `${t.privacy} — ${product.name}`], [pr.terms, `${t.terms} — ${product.name}`]);
  items.push([sr.rights, t.rights]);
  return `<nav class="site-nav" aria-label="${t.navLabel}"><div class="container"><ul>${items.map(([href, label]) => `<li><a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul></div></nav>`;
}

function footer(locale, product) {
  const t = copy[locale];
  const sr = site.routes[locale];
  const contact = product?.contacts?.privacy ?? site.contacts.privacy;
  const links = [[sr.legalCenter, t.legalCenter], [sr.sitePrivacy, t.sitePrivacy], [sr.siteTerms, t.siteTerms], [sr.rights, t.rights]];
  return `<footer class="site-footer"><div class="container footer-content"><ul class="footer-links">${links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}<li><a href="mailto:${contact}">${t.contact}</a></li></ul><p>${t.owner}: ${site.owner}</p><p><small>${t.technicalNote}</small></p></div></footer>`;
}

function page({ locale, title, subtitle, route, body, product, canonical = url(route), robots = "index, follow", pairRoute, ptAlternate, enAlternate }) {
  const t = copy[locale];
  const ptRoute = ptAlternate ?? (locale === "pt-BR" ? route : pairRoute);
  const enRoute = enAlternate ?? (locale === "en" ? route : pairRoute);
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Daniel Spalla</title>
  <meta name="description" content="${subtitle}" />
  <meta name="author" content="${site.owner}" />
  <meta name="robots" content="${robots}" />
  <link rel="canonical" href="${canonical}" />
  <link rel="alternate" hreflang="pt-BR" href="${url(ptRoute)}" />
  <link rel="alternate" hreflang="en" href="${url(enRoute)}" />
  <link rel="alternate" hreflang="x-default" href="${url(ptRoute)}" />
  <link rel="stylesheet" href="/css/style.css" />
  <link rel="icon" href="/imagens/favicon.svg" type="image/svg+xml" />
</head>
<body>
  <a class="skip-link" href="#content">${t.skip}</a>
  <header class="site-header"><div class="container header-content"><p class="eyebrow">danielspalla.com.br</p><h1>${title}</h1><p class="subtitle">${subtitle}</p><nav class="language-switcher" aria-label="${t.language}"><a href="${ptRoute}"${locale === "pt-BR" ? ' aria-current="true"' : ""}>${t.pt}</a> | <a href="${enRoute}"${locale === "en" ? ' aria-current="true"' : ""}>${t.en}</a></nav></div></header>
  ${nav(locale, route, product)}
  <main id="content"><div class="container">${body}</div></main>
  ${footer(locale, product)}
</body>
</html>
`;
}

const meta = (product, locale) => `<p class="meta"><span><strong>${copy[locale].updated}:</strong> ${copy[locale].date(product.effectiveDate)}</span><span><strong>${copy[locale].version}:</strong> ${product.version}</span></p>`;

function privacyBody(product, locale) {
  const p = product.routes[locale];
  const sr = site.routes[locale];
  const contact = product.contacts.privacy;
  const partyLinks = productParties(product).map(item => `<li><a href="${item.privacyUrl[locale]}">${item.name}</a> — ${item.purpose[locale].join(", ")}</li>`).join("");
  if (locale === "pt-BR") return `<article class="document">${meta(product, locale)}
<p class="summary"><strong>Resumo:</strong> o ${product.name} não exige conta e não mantém banco próprio de perfis. Telefone, mensagem e anexos escolhidos pelo usuário são tratados no dispositivo e enviados ao WhatsApp ou a outro aplicativo somente por iniciativa do usuário. Serviços de publicidade e cobrança podem tratar dados técnicos ou transacionais conforme suas próprias políticas.</p>
<h2>1. Objetivo e escopo</h2><p>Esta política explica como o aplicativo ${product.name}, pacote Android <code>${product.packageId}</code>, trata informações. O aplicativo é disponibilizado por ${site.owner}.</p><p>Outros produtos possuem documentos próprios no <a href="${sr.legalCenter}">Centro Jurídico</a>.</p>
<h2>2. Informações que o aplicativo não coleta diretamente</h2><p>O ${product.name} não exige cadastro e não solicita diretamente nome, e-mail, fotografia de perfil ou lista de contatos. O desenvolvedor não mantém banco próprio de contas ou perfis.</p><p>Telefone e mensagem opcional são usados no dispositivo para montar a ação escolhida. A auditoria do código não encontrou envio desses campos a servidor próprio do desenvolvedor.</p>
<h2>3. Dados locais e compartilhamento iniciado pelo usuário</h2><p>Preferências funcionais, créditos e estado de benefícios ou assinatura ficam localmente no dispositivo. Imagens e arquivos selecionados são entregues ao aplicativo escolhido por recursos do Android; o desenvolvedor não recebe cópia em servidor próprio.</p>
<h2>4. Publicidade</h2><p>O aplicativo usa ${product.advertising.provider}. O fornecedor pode tratar endereço IP para localização aproximada, interações, diagnósticos, desempenho e identificadores do dispositivo para exibir, limitar e medir anúncios, prevenir fraude e proteger serviços, conforme região, configuração e escolhas de privacidade.</p>
<h2>5. Compras e assinaturas</h2><p>Créditos e assinaturas são processados por ${product.payments.provider}. O desenvolvedor não recebe os dados completos do cartão. O aplicativo consulta a plataforma para exibir produtos, confirmar compras, restaurar direitos e verificar assinaturas ativas.</p>
<h2>6. Bases e finalidades</h2><p>Quando aplicável, o tratamento sob responsabilidade do desenvolvedor pode se apoiar na execução do serviço ou contrato, cumprimento de obrigação legal, legítimo interesse para segurança e prevenção de fraude e consentimento quando exigido.</p>
<h2>7. Compartilhamento e terceiros</h2><p>O desenvolvedor não vende dados pessoais. Dados técnicos podem ser tratados pelos fornecedores integrados, e conteúdo chega ao aplicativo escolhido porque o usuário iniciou a ação.</p><ul>${partyLinks}</ul>
<h2>8. Retenção e exclusão</h2><p>O desenvolvedor não armazena contas ou perfis pessoais. Dados locais permanecem até exclusão pelo usuário ou desinstalação. Fornecedores mantêm dados segundo seus próprios prazos e obrigações.</p><p>Veja <a href="${p.deletion}">Exclusão de Dados</a>.</p>
<h2>9. Segurança</h2><p>São adotadas medidas razoáveis para reduzir riscos, mas nenhum sistema é totalmente imune a incidentes.</p>
<h2>10. Escolhas e direitos</h2><p>O usuário pode apagar dados locais, desinstalar o aplicativo, revisar permissões, gerenciar publicidade e administrar compras e assinaturas. Consulte <a href="${sr.rights}">Direitos dos Titulares</a>.</p>
<h2>11. Crianças e adolescentes</h2><p>Esta política não define nem altera o público-alvo ou a classificação etária no Google Play. Uma oferta a crianças ou público misto exige configuração de anúncios e revisão específica.</p>
<h2>12. Transferências internacionais</h2><p>Fornecedores podem tratar informações em outros países, observados os mecanismos e salvaguardas aplicáveis.</p>
<h2>13. Alterações e contato</h2><p>Esta política pode mudar quando o aplicativo, SDKs ou requisitos legais mudarem. Contato: <a href="mailto:${contact}">${contact}</a>.</p></article>`;
  return `<article class="document">${meta(product, locale)}
<p class="summary"><strong>Summary:</strong> ${product.name} does not require an account and does not maintain its own profile database. Phone numbers, messages, and attachments selected by the user are handled on the device and sent to WhatsApp or another app only at the user's initiative. Advertising and billing services may process technical or transactional data under their own policies.</p>
<h2>1. Purpose and scope</h2><p>This policy explains how ${product.name}, Android package <code>${product.packageId}</code>, handles information. The app is provided by ${site.owner}.</p><p>Other products have their own documents in the <a href="${sr.legalCenter}">Legal Center</a>.</p>
<h2>2. Information the app does not collect directly</h2><p>${product.name} does not require registration and does not directly request a name, email address, profile photo, or contact list. The developer does not maintain an account or user profile database.</p><p>A phone number and optional message are used on the device to prepare the requested action. The code audit found no transmission of these fields to the developer's own server.</p>
<h2>3. Local data and user-initiated sharing</h2><p>Functional preferences, credits, and benefit or subscription status remain locally on the device. Selected images and files are delivered through Android sharing features; the developer does not receive a server copy.</p>
<h2>4. Advertising</h2><p>The app uses ${product.advertising.provider}. Depending on region, configuration, and privacy choices, the provider may process an IP address for approximate location, interactions, diagnostics, performance data, and device identifiers to serve, limit, and measure ads, prevent fraud, and protect services.</p>
<h2>5. Purchases and subscriptions</h2><p>Credits and subscriptions are processed by ${product.payments.provider}. The developer does not receive full card details. The app queries the platform to display products, confirm purchases, restore entitlements, and verify active subscriptions.</p>
<h2>6. Purposes and legal bases</h2><p>Where applicable, processing under the developer's responsibility may rely on performance of the requested service or contract, compliance with legal obligations, legitimate interests in security and fraud prevention, and consent where required.</p>
<h2>7. Sharing and third parties</h2><p>The developer does not sell personal data. Integrated providers may process technical data, and content reaches the selected app because the user initiated the action.</p><ul>${partyLinks}</ul>
<h2>8. Retention and deletion</h2><p>The developer stores no accounts or personal profiles. Local data remains until the user deletes it or uninstalls the app. Providers retain data under their own schedules and obligations.</p><p>See <a href="${p.deletion}">Data Deletion</a>.</p>
<h2>9. Security</h2><p>Reasonable safeguards are used to reduce risk, but no system is completely immune from incidents.</p>
<h2>10. Choices and rights</h2><p>Users may clear local data, uninstall the app, review permissions, manage advertising choices, and administer purchases and subscriptions. See <a href="${sr.rights}">Data Subject Rights</a>.</p>
<h2>11. Children and teenagers</h2><p>This policy does not define or change the target audience or age rating in Google Play. Offering the app to children or a mixed audience requires compatible ad settings and a specific review.</p>
<h2>12. International transfers</h2><p>Providers may process information in other countries, subject to applicable transfer mechanisms and safeguards.</p>
<h2>13. Changes and contact</h2><p>This policy may change when the app, its SDKs, or legal requirements change. Contact: <a href="mailto:${contact}">${contact}</a>.</p></article>`;
}

function termsBody(product, locale) {
  const p = product.routes[locale];
  const contact = product.contacts.support;
  if (locale === "pt-BR") return `<article class="document">${meta(product, locale)}<h2>1. Aceitação</h2><p>Ao instalar ou usar o ${product.name}, o usuário concorda com estes Termos de Uso.</p><h2>2. Finalidade</h2><p>O aplicativo auxilia a iniciar conversas no WhatsApp sem salvar previamente o número e a compartilhar conteúdo. Não é afiliado, patrocinado ou administrado pelo WhatsApp ou pela Meta.</p><h2>3. Uso adequado</h2><p>O usuário responde pelo destinatário e pela legitimidade do conteúdo. São proibidos spam, fraude, assédio, conteúdo ilegal e violação de direitos.</p><h2>4. Terceiros</h2><p>Conversas, pagamentos, anúncios e compartilhamento dependem de Android, Google Play, Google AdMob, WhatsApp e aplicativos escolhidos pelo usuário.</p><h2>5. Publicidade</h2><p>A versão gratuita pode exibir anúncios. Um benefício sem publicidade remove anúncios do ${product.name} enquanto ativo, sem controlar anúncios de terceiros.</p><h2>6. Compras, créditos e assinaturas</h2><p>Compras e assinaturas são cobradas pelo Google Play. Condições exibidas na compra prevalecem. Assinaturas podem renovar automaticamente até cancelamento no Google Play. Limpar dados ou trocar de dispositivo pode afetar créditos locais.</p><h2>7. Licença</h2><p>É concedida licença pessoal, limitada, revogável, não exclusiva e intransferível.</p><h2>8. Disponibilidade</h2><p>O aplicativo e integrações podem mudar, ser interrompidos ou descontinuados.</p><h2>9. Responsabilidade</h2><p>Nos limites legais, o desenvolvedor não responde por conteúdo enviado pelo usuário ou indisponibilidade de terceiros. Direitos obrigatórios do consumidor permanecem preservados.</p><h2>10. Privacidade</h2><p>Consulte a <a href="${p.privacy}">Política de Privacidade</a>.</p><h2>11. Legislação</h2><p>Aplica-se a legislação brasileira, sem afastar direitos e foros obrigatórios do consumidor.</p><h2>12. Contato</h2><p><a href="mailto:${contact}">${contact}</a></p></article>`;
  return `<article class="document">${meta(product, locale)}<h2>1. Acceptance</h2><p>By installing or using ${product.name}, the user agrees to these Terms of Use.</p><h2>2. Purpose</h2><p>The app helps users start WhatsApp conversations without first saving a number and share content. It is not affiliated with, sponsored by, or administered by WhatsApp or Meta.</p><h2>3. Acceptable use</h2><p>Users are responsible for the recipient and legitimacy of content. Spam, fraud, harassment, illegal content, and infringement are prohibited.</p><h2>4. Third-party services</h2><p>Conversations, payments, ads, and sharing depend on Android, Google Play, Google AdMob, WhatsApp, and apps selected by the user.</p><h2>5. Advertising</h2><p>The free version may display ads. An ad-free benefit removes ads from ${product.name} while active but does not control third-party ads.</p><h2>6. Purchases, credits, and subscriptions</h2><p>Google Play charges for purchases and subscriptions. Terms shown at checkout govern the transaction. Subscriptions may renew automatically until canceled through Google Play. Clearing data or changing devices may affect local credits.</p><h2>7. License</h2><p>A personal, limited, revocable, non-exclusive, and non-transferable license is granted.</p><h2>8. Availability</h2><p>The app and integrations may change, be interrupted, or be discontinued.</p><h2>9. Liability</h2><p>To the extent permitted by law, the developer is not responsible for user-submitted content or third-party outages. Mandatory consumer rights remain unaffected.</p><h2>10. Privacy</h2><p>See the <a href="${p.privacy}">Privacy Policy</a>.</p><h2>11. Governing law</h2><p>Brazilian law applies without limiting mandatory consumer rights or forums.</p><h2>12. Contact</h2><p><a href="mailto:${contact}">${contact}</a></p></article>`;
}

function deletionBody(product, locale) {
  const contact = product.contacts.privacy;
  const p = product.routes[locale];
  if (locale === "pt-BR") return `<article class="document">${meta(product, locale)}<p class="notice"><strong>O ${product.name} não cria contas.</strong> Não existe conta armazenada em servidor próprio para excluir.</p><h2>Apagar dados locais</h2><ol><li>Abra Configurações no Android.</li><li>Acesse Aplicativos e selecione ${product.name}.</li><li>Abra Armazenamento.</li><li>Use Limpar dados ou Limpar armazenamento.</li></ol><p>A desinstalação também remove dados locais, sujeito às configurações de backup do Android.</p><h2>Compras e assinaturas</h2><p>São administradas pelo Google Play. Limpar dados não cancela assinatura; use Pagamentos e assinaturas no Google Play.</p><h2>Dados de terceiros</h2><p>Dados mantidos de forma independente por Google, WhatsApp ou outro aplicativo devem ser administrados nos canais do respectivo fornecedor.</p><h2>Solicitação</h2><p>Escreva para <a href="mailto:${contact}">${contact}</a>. Não envie documento de identidade no primeiro contato.</p><p><a class="button" href="${p.privacy}">Ver Política de Privacidade</a></p></article>`;
  return `<article class="document">${meta(product, locale)}<p class="notice"><strong>${product.name} does not create user accounts.</strong> There is no account on the developer's server to delete.</p><h2>Delete local data</h2><ol><li>Open Android Settings.</li><li>Open Apps and select ${product.name}.</li><li>Open Storage.</li><li>Choose Clear data or Clear storage.</li></ol><p>Uninstalling also removes local data, subject to Android backup settings.</p><h2>Purchases and subscriptions</h2><p>Google Play administers them. Clearing app data does not cancel a subscription; use Payments &amp; subscriptions in Google Play.</p><h2>Third-party data</h2><p>Data independently held by Google, WhatsApp, or another app must be managed through that provider's controls.</p><h2>Request</h2><p>Email <a href="mailto:${contact}">${contact}</a>. Do not send identity documents in the first message.</p><p><a class="button" href="${p.privacy}">View Privacy Policy</a></p></article>`;
}

function centerBody(locale) {
  const t = copy[locale];
  const sr = site.routes[locale];
  const cards = products.map(product => {
    const pr = product.routes[locale];
    const links = product.documents.map(kind => `<a href="${pr[kind]}">${t[kind]}</a>`);
    if (pr.home) links.push(`<a href="${pr.home}">${locale === "pt-BR" ? "Site do jogo" : "Game website"}</a>`);
    return `<article class="card"><h2>${product.name}</h2><p>${t.productDocuments}</p><p>${links.join(" · ")}</p></article>`;
  }).join("") + `<article class="card"><h2>BubbleScape</h2><p>${locale === "pt-BR" ? "Jogo Android com publicidade do Google AdMob." : "Android game with Google AdMob advertising."}</p><p><a href="${bubble[locale === "pt-BR" ? 0 : 1]}">${t.privacy}</a></p></article>`;
  return `<section class="grid" aria-label="${t.legalCenter}">${cards}<article class="card"><h2>${t.siteLabel}</h2><p><a href="${sr.sitePrivacy}">${t.sitePrivacy}</a> · <a href="${sr.cookies}">${t.cookies}</a> · <a href="${sr.siteTerms}">${t.siteTerms}</a></p></article><article class="card"><h2>${t.rights}</h2><p>${t.rightsBlurb}</p><p><a href="${sr.rights}">${t.rights}</a></p></article></section>`;
}

function siteBody(kind, locale) {
  const t = copy[locale];
  const contact = site.contacts.privacy;
  const cloudflare = partiesInventory.thirdParties.find(item => item.name === "Cloudflare");
  const hosting = locale === "pt-BR" ? `GitHub Pages hospeda o site e Cloudflare atua como proxy, entrega e proteção do domínio. Esses fornecedores podem tratar IP, data, hora, URL, navegador e registros de segurança conforme suas políticas.` : `GitHub Pages hosts the site and Cloudflare proxies, delivers, and protects the domain. These providers may process IP addresses, date and time, requested URLs, browser information, and security logs under their policies.`;
  const texts = locale === "pt-BR" ? {
    sitePrivacy: `<h2>1. Escopo</h2><p>Este aviso descreve o site danielspalla.com.br. Cada aplicativo possui política específica.</p><h2>2. Funcionamento</h2><p>O site entrega HTML estático, sem cadastro, formulário, banco de visitantes, analytics ou publicidade nas páginas jurídicas.</p><h2>3. Infraestrutura</h2><p>${hosting}</p><p><a href="${cloudflare.privacyUrl[locale]}">Política da Cloudflare</a></p><h2>4. Direitos e contato</h2><p><a href="mailto:${contact}">${contact}</a></p>`,
    siteTerms: `<h2>1. Uso</h2><p>O domínio oferece informações institucionais, jurídicas e de suporte, sem cadastro.</p><h2>2. Conteúdo</h2><p>Os textos refletem o comportamento técnico auditado, mas não são consultoria jurídica individual.</p><h2>3. Uso adequado</h2><p>É proibido interferir na disponibilidade, explorar falhas ou automatizar tráfego abusivo.</p><h2>4. Disponibilidade</h2><p>O site pode ser atualizado ou interrompido.</p><h2>5. Contato</h2><p><a href="mailto:${contact}">${contact}</a></p>`,
    cookies: `<h2>1. Situação atual</h2><p>As páginas jurídicas são HTML estático e não usam cookies próprios não essenciais, analytics ou publicidade.</p><h2>2. Infraestrutura</h2><p>${hosting}</p><h2>3. Links externos</h2><p>Sites de destino podem usar cookies segundo suas próprias políticas.</p><h2>4. Mudanças</h2><p>Se cookies não essenciais forem adicionados, esta política e os mecanismos de escolha serão revistos.</p>`,
    rights: `<h2>Seus direitos</h2><p>A LGPD pode assegurar confirmação, acesso, correção, anonimização, bloqueio, eliminação, portabilidade quando regulamentada, informação, revogação de consentimento, oposição e revisão de decisões automatizadas.</p><h2>Como solicitar</h2><p>Escreva para <a href="mailto:${contact}">${contact}</a>, indique o produto e descreva o pedido. Não envie documento ou dado sensível no primeiro contato.</p><h2>Limites práticos</h2><p>Dados apenas no dispositivo devem ser apagados pelo usuário. Dados de controladores independentes precisam ser tratados com esses fornecedores.</p>`
  } : {
    sitePrivacy: `<h2>1. Scope</h2><p>This notice describes danielspalla.com.br. Each app has its own policy.</p><h2>2. Operation</h2><p>The site serves static HTML with no registration, forms, visitor database, analytics, or advertising on legal pages.</p><h2>3. Infrastructure</h2><p>${hosting}</p><p><a href="${cloudflare.privacyUrl[locale]}">Cloudflare Privacy Policy</a></p><h2>4. Rights and contact</h2><p><a href="mailto:${contact}">${contact}</a></p>`,
    siteTerms: `<h2>1. Use</h2><p>The domain provides institutional, legal, and support information without registration.</p><h2>2. Content</h2><p>The texts reflect audited technical behavior but are not individual legal advice.</p><h2>3. Acceptable use</h2><p>Interfering with availability, exploiting vulnerabilities, or automating abusive traffic is prohibited.</p><h2>4. Availability</h2><p>The site may be updated or interrupted.</p><h2>5. Contact</h2><p><a href="mailto:${contact}">${contact}</a></p>`,
    cookies: `<h2>1. Current status</h2><p>The legal pages are static HTML and use no first-party non-essential cookies, analytics, or advertising.</p><h2>2. Infrastructure</h2><p>${hosting}</p><h2>3. External links</h2><p>Destination sites may use cookies under their own policies.</p><h2>4. Changes</h2><p>If non-essential cookies are added, this policy and choice mechanisms will be reviewed.</p>`,
    rights: `<h2>Your rights</h2><p>Applicable law, including Brazil's LGPD, may provide rights of confirmation, access, correction, anonymization, blocking, deletion, portability when regulated, information, withdrawal of consent, objection, and review of automated decisions.</p><h2>How to request</h2><p>Email <a href="mailto:${contact}">${contact}</a>, identify the product, and describe the request. Do not send identity documents or sensitive data in the first message.</p><h2>Practical limits</h2><p>Data held only on the device must be deleted by the user. Data held by independent controllers must be addressed with those providers.</p>`
  };
  return `<article class="document"><p class="meta"><span><strong>${t.updated}:</strong> ${t.date(site.effectiveDate)}</span><span><strong>${t.version}:</strong> ${site.version}</span></p>${texts[kind]}</article>`;
}

const pages = [];
for (const locale of site.locales) {
  const sr = site.routes[locale];
  const other = locale === "pt-BR" ? "en" : "pt-BR";
  const titles = copy[locale];
  for (const kind of ["legalCenter", "sitePrivacy", "siteTerms", "cookies", "rights"]) {
    const route = sr[kind];
    const pairRoute = site.routes[other][kind];
    const title = kind === "legalCenter" ? titles.legalCenter : titles[kind];
    const body = kind === "legalCenter" ? centerBody(locale) : siteBody(kind, locale);
    pages.push([fileFromRoute(route), page({ locale, title, subtitle: kind === "legalCenter" ? titles.centerSubtitle : title, route, pairRoute, body })]);
  }
  for (const product of products.filter(item => item.locales.includes(locale))) {
    if (product.slug === "pequenos-mundos") pages.push([fileFromRoute(product.routes[locale].home), worldsHome(product, site, locale)]);
    if (product.slug === "toybellion") {
      for (const [route, content] of toybellionPages(product, site, locale)) {
        pages.push([fileFromRoute(route), content]);
      }
      continue;
    }
    const pr = product.routes[locale];
    for (const kind of product.documents) {
      const route = pr[kind];
      const pairRoute = product.routes[other][kind];
      const title = `${titles[kind]} — ${product.name}`;
      const body = product.slug === "pequenos-mundos" ? `<article class="document">${meta(product, locale)}${worldsDocument(product, site, locale, kind)}</article>` : kind === "privacy" ? privacyBody(product, locale) : kind === "terms" ? termsBody(product, locale) : deletionBody(product, locale);
      pages.push([fileFromRoute(route), page({ locale, title, subtitle: `${product.name} — Android`, route, pairRoute, product, body })]);
    }
  }
}

const primary = products[0];
const officialPt = primary.routes["pt-BR"].privacy;
const officialEn = primary.routes.en.privacy;
pages.push(["paginas/index.html", page({ locale: "pt-BR", title: `${copy["pt-BR"].privacy} — ${primary.name}`, subtitle: "Página de compatibilidade", route: "/paginas/", pairRoute: officialEn, ptAlternate: officialPt, enAlternate: officialEn, product: primary, canonical: url(officialPt), robots: "noindex, follow", body: `<article class="document"><p class="notice">Esta rota antiga é mantida por compatibilidade. A política oficial está no endereço abaixo.</p><p><a class="button" href="${officialPt}">Abrir Política de Privacidade</a></p></article>` })]);

for (const [file, content] of pages) {
  const target = path.join(root, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

const canonicalRoutes = ["/", "/en/", ...bubble];
for (const locale of site.locales) {
  canonicalRoutes.push(...Object.values(site.routes[locale]));
  for (const product of products.filter(item => item.locales.includes(locale))) canonicalRoutes.push(...Object.values(product.routes[locale]));
}
const routePairs = new Map([["/", ["/", "/en/"]], ["/en/", ["/", "/en/"]]]);
for (const [kind] of sitePairs) routePairs.set(site.routes["pt-BR"][kind], [site.routes["pt-BR"][kind], site.routes.en[kind]]), routePairs.set(site.routes.en[kind], [site.routes["pt-BR"][kind], site.routes.en[kind]]);
for (const route of bubble) routePairs.set(route, bubble);
for (const product of products) for (const kind of Object.keys(product.routes["pt-BR"])) {
  const pair = [product.routes["pt-BR"][kind], product.routes.en[kind]];
  for (const route of pair) routePairs.set(route, pair);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...new Set(canonicalRoutes)].map(route => { const [pt, en] = routePairs.get(route); return `  <url>\n    <loc>${url(route)}</loc>\n    <xhtml:link rel="alternate" hreflang="pt-BR" href="${url(pt)}" />\n    <xhtml:link rel="alternate" hreflang="en" href="${url(en)}" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url(pt)}" />\n  </url>`; }).join("\n")}\n</urlset>\n`;
await writeFile(path.join(root, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`, "utf8");

console.log(`Centro Jurídico gerado: ${pages.length} páginas públicas em ${site.locales.join(", ")}.`);
