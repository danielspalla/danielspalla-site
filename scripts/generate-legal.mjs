import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const domain = "https://www.danielspalla.com.br";
const contact = "suporte@papumchat.com";
const date = "17 de julho de 2026";
const version = "1.0";

const navItems = [
  ["/legal/", "Centro Jurídico"],
  ["/apps/papum/privacidade.html", "Privacidade do PAPUM"],
  ["/apps/papum/termos.html", "Termos do PAPUM"],
  ["/legal/direitos-dos-titulares.html", "Seus direitos"]
];

function nav(current) {
  return `<nav class="site-nav" aria-label="Navegação jurídica"><div class="container"><ul>${navItems.map(([href, label]) => `<li><a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul></div></nav>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-content"><ul class="footer-links"><li><a href="/legal/">Centro Jurídico</a></li><li><a href="/apps/papum/privacidade.html">Política de Privacidade</a></li><li><a href="/apps/papum/termos.html">Termos de Uso</a></li><li><a href="/legal/direitos-dos-titulares.html">Direitos dos Titulares</a></li><li><a href="mailto:${contact}">Contato</a></li></ul><p>Responsável: Daniel Spalla Magalhães</p><p><small>Documentação técnica e informativa. Não representa promessa de conformidade jurídica absoluta.</small></p></div></footer>`;
}

function page({ title, subtitle, route, current = route, body, description = subtitle, canonical = `${domain}${route}` }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Daniel Spalla</title>
  <meta name="description" content="${description}" />
  <meta name="author" content="Daniel Spalla Magalhães" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <link rel="stylesheet" href="/css/style.css" />
  <link rel="icon" href="/imagens/favicon.svg" type="image/svg+xml" />
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="site-header"><div class="container header-content"><p class="eyebrow">danielspalla.com.br</p><h1>${title}</h1><p class="subtitle">${subtitle}</p></div></header>
  ${nav(current)}
  <main id="conteudo"><div class="container">${body}</div></main>
  ${footer()}
</body>
</html>
`;
}

const meta = `<p class="meta"><span><strong>Última atualização:</strong> ${date}</span><span><strong>Versão:</strong> ${version}</span></p>`;

const papumPrivacy = `<article class="document">
${meta}
<p class="summary"><strong>Resumo:</strong> o PAPUM não exige conta e não mantém um banco próprio de perfis. Número de telefone, mensagem e anexos escolhidos pelo usuário são tratados no dispositivo e encaminhados ao WhatsApp ou a outro aplicativo somente por iniciativa do usuário. AdMob e Google Play Billing processam dados técnicos ou transacionais conforme suas próprias políticas.</p>
<h2>1. Objetivo e escopo</h2>
<p>Esta Política de Privacidade explica como o aplicativo PAPUM, identificado no Android pelo pacote <code>br.com.danielspalla.papumchat</code>, trata informações durante sua instalação e utilização. O aplicativo é disponibilizado por Daniel Spalla Magalhães.</p>
<p>Esta política cobre o PAPUM e os serviços de terceiros integrados ao aplicativo. Outros produtos possuem documentos próprios no <a href="/legal/">Centro Jurídico</a>.</p>
<h2>2. Informações que o PAPUM não coleta diretamente</h2>
<p>O PAPUM não exige cadastro ou criação de conta e não solicita diretamente nome, endereço de e-mail, fotografia de perfil ou lista de contatos. O desenvolvedor não mantém banco de dados próprio de contas ou perfis de usuários do PAPUM.</p>
<p>Para abrir uma conversa, o usuário pode informar um número de telefone e uma mensagem opcional. Esses dados são usados no dispositivo para montar a ação escolhida e abrir o WhatsApp. A auditoria do código não encontrou envio desses campos a servidor próprio do desenvolvedor.</p>
<h2>3. Dados locais, anexos e compartilhamento iniciado pelo usuário</h2>
<p>O aplicativo armazena localmente preferências funcionais, quantidade de créditos e estado de benefícios ou assinatura. Esses registros permanecem no dispositivo e podem ser apagados nas configurações do Android.</p>
<p>Quando o usuário seleciona uma imagem ou arquivo, o PAPUM usa os recursos de seleção e compartilhamento do Android para entregar o conteúdo ao aplicativo escolhido. O desenvolvedor não recebe uma cópia em servidor próprio. O aplicativo declara permissão de leitura de armazenamento somente para versões do Android até a API 32.</p>
<p>O tratamento posterior pelo WhatsApp ou por outro aplicativo escolhido pelo usuário é regido pelas políticas desse terceiro.</p>
<h2>4. Publicidade e Google AdMob</h2>
<p>O PAPUM utiliza o Google AdMob para exibir anúncios a usuários sem benefício de remoção de publicidade ativo. Por meio do Google Mobile Ads SDK, o Google pode coletar ou compartilhar automaticamente informações técnicas, dependendo do dispositivo, região, configuração do aplicativo e escolhas de privacidade.</p>
<p>Segundo a documentação do fornecedor, essas informações podem incluir endereço IP para estimar localização aproximada; interações com o aplicativo e anúncios; dados de diagnóstico e desempenho; e identificadores do dispositivo, como o identificador de publicidade e identificadores definidos pelo app.</p>
<p>Esses dados podem ser usados para exibir, limitar e medir anúncios, personalizar publicidade quando permitido, produzir métricas, detectar fraude e proteger os serviços. O desenvolvedor não usa essas informações para identificar o usuário diretamente pelo nome.</p>
<h2>5. Compras e assinaturas no Google Play</h2>
<p>O PAPUM oferece créditos avulsos e assinaturas de envios ilimitados sem publicidade. O pagamento, a renovação, a validação e o gerenciamento das compras são processados pelo Google Play. O desenvolvedor não recebe os dados completos do cartão do usuário.</p>
<p>O aplicativo consulta o Google Play para exibir produtos, confirmar compras, restaurar direitos e verificar assinaturas ativas. Informações locais sobre créditos e benefícios são mantidas no dispositivo. Histórico de pagamentos, método de pagamento e obrigações de retenção do Google seguem a política do próprio fornecedor.</p>
<h2>6. Finalidades e bases legais</h2>
<p>Quando aplicável ao tratamento sob responsabilidade do desenvolvedor, as operações podem se apoiar na execução do serviço solicitado pelo usuário, na execução de contrato para compras e assinaturas, no cumprimento de obrigação legal, no legítimo interesse para segurança e prevenção de fraude e no consentimento quando a legislação exigir.</p>
<p>Publicidade personalizada e outros tratamentos dependentes de consentimento devem respeitar as escolhas apresentadas ao usuário. Esta política não substitui um mecanismo de consentimento quando ele for obrigatório.</p>
<h2>7. Compartilhamento e terceiros</h2>
<p>O desenvolvedor não vende dados pessoais. Dados técnicos de publicidade podem ser transmitidos ao Google e, conforme a configuração do AdMob, a fornecedores autorizados de tecnologia publicitária. Compras e assinaturas são tratadas pelo Google Play. Conteúdo enviado ao WhatsApp ou a outro aplicativo é compartilhado porque o usuário iniciou essa ação.</p>
<ul><li><a href="https://policies.google.com/privacy?hl=pt-BR">Política de Privacidade do Google</a></li><li><a href="https://policies.google.com/technologies/ads?hl=pt-BR">Tecnologias de publicidade do Google</a></li><li><a href="https://myadcenter.google.com/?hl=pt-BR">Minha Central de Anúncios do Google</a></li><li><a href="https://www.whatsapp.com/legal/privacy-policy">Política de Privacidade do WhatsApp</a></li></ul>
<h2>8. Retenção e exclusão</h2>
<p>O desenvolvedor não armazena contas ou perfis pessoais do PAPUM. Preferências, créditos e benefícios locais permanecem no dispositivo até serem apagados pelo usuário ou pela desinstalação. O Google e outros fornecedores mantêm dados conforme seus próprios prazos, configurações e obrigações legais.</p>
<p>Veja as instruções em <a href="/apps/papum/exclusao-de-dados.html">Exclusão de dados do PAPUM</a>. O desenvolvedor não pode apagar diretamente dados mantidos de forma independente pelo Google, WhatsApp ou outros aplicativos.</p>
<h2>9. Segurança</h2>
<p>São adotadas medidas razoáveis para reduzir riscos de acesso, alteração, divulgação ou destruição indevida. Serviços do Google usam mecanismos de proteção em trânsito conforme a documentação do fornecedor. Nenhum sistema é totalmente imune a incidentes.</p>
<h2>10. Escolhas e direitos do usuário</h2>
<p>O usuário pode apagar dados locais, desinstalar o app, revisar permissões, gerenciar o identificador de publicidade, ajustar a personalização de anúncios e administrar compras e assinaturas no Google Play.</p>
<p>Nos limites da legislação aplicável, o titular pode solicitar confirmação, acesso, correção, informação sobre compartilhamento, oposição, portabilidade quando aplicável e eliminação de dados tratados com base em consentimento, observadas as exceções legais. Consulte <a href="/legal/direitos-dos-titulares.html">Direitos dos Titulares</a>.</p>
<h2>11. Crianças e adolescentes</h2>
<p>Esta política não define nem altera o público-alvo ou a classificação etária declarados no Google Play. Qualquer oferta do PAPUM a crianças ou público misto exige configuração compatível dos anúncios e revisão específica das Políticas para Famílias. Pais ou responsáveis podem entrar em contato se acreditarem que houve tratamento inadequado de dados de menor.</p>
<h2>12. Transferências internacionais</h2>
<p>Google, WhatsApp e outros fornecedores podem processar informações em outros países. Nessas situações, o tratamento deve observar os mecanismos e salvaguardas aplicáveis.</p>
<h2>13. Alterações e contato</h2>
<p>Esta política poderá ser atualizada quando o aplicativo, seus SDKs ou requisitos legais mudarem. A data e a versão serão atualizadas nesta página.</p>
<p>Para dúvidas ou solicitações de privacidade, escreva para <a href="mailto:${contact}">${contact}</a>. Para facilitar a análise, informe que a solicitação se refere ao PAPUM, sem enviar documentos ou dados sensíveis desnecessários.</p>
</article>`;

const papumTerms = `<article class="document">
${meta}
<h2>1. Aceitação</h2><p>Ao instalar ou usar o PAPUM, o usuário concorda com estes Termos de Uso. Se não concordar, deve deixar de utilizar o aplicativo.</p>
<h2>2. Finalidade</h2><p>O PAPUM auxilia o usuário a iniciar conversas no WhatsApp sem salvar previamente o número na agenda e a compartilhar conteúdo por aplicativos instalados. O PAPUM não é afiliado, patrocinado ou administrado pelo WhatsApp ou pela Meta.</p>
<h2>3. Uso adequado</h2><p>O usuário é responsável por informar corretamente o destinatário e por ter base legítima para qualquer mensagem ou arquivo enviado. É proibido usar o aplicativo para spam, fraude, assédio, conteúdo ilegal, violação de direitos ou tentativa de contornar regras de terceiros.</p>
<h2>4. Serviços de terceiros</h2><p>O funcionamento de conversas, pagamentos, anúncios e compartilhamento depende de Android, Google Play, Google AdMob, WhatsApp e outros aplicativos escolhidos pelo usuário. Esses serviços possuem termos próprios e podem alterar ou interromper funcionalidades.</p>
<h2>5. Publicidade</h2><p>A versão gratuita pode exibir anúncios fornecidos pelo Google AdMob. A disponibilidade e o formato dos anúncios podem variar. Assinaturas ou benefícios anunciados como “sem publicidade” removem os anúncios do PAPUM enquanto o direito estiver ativo, sem controlar publicidade exibida por terceiros.</p>
<h2>6. Compras, créditos e assinaturas</h2><p>Compras avulsas e assinaturas são oferecidas e cobradas pelo Google Play. Preço, moeda, impostos, período, eventual teste, renovação e condições exibidas na tela de compra prevalecem para a transação.</p><p>Assinaturas podem se renovar automaticamente até o cancelamento pelo usuário nas configurações do Google Play. O cancelamento interrompe renovações futuras e não implica reembolso automático do período já cobrado. Pedidos de reembolso seguem as regras e os canais do Google Play e a legislação aplicável.</p><p>Créditos consumíveis são vinculados à instalação e ao estado local do aplicativo, salvo restauração tecnicamente oferecida pelo Google Play. Limpar dados ou trocar de dispositivo pode afetar créditos locais. Assinaturas ativas podem ser consultadas e restauradas pelo Google Play.</p>
<h2>7. Licença e propriedade intelectual</h2><p>O usuário recebe licença pessoal, limitada, revogável, não exclusiva e intransferível para utilizar o PAPUM de acordo com estes termos. Marcas, código, identidade visual e demais elementos permanecem com seus respectivos titulares.</p>
<h2>8. Disponibilidade e alterações</h2><p>O aplicativo pode receber correções, mudanças ou descontinuação. Não há garantia de disponibilidade ininterrupta, compatibilidade com todos os dispositivos ou funcionamento permanente de integrações de terceiros.</p>
<h2>9. Responsabilidade</h2><p>Dentro dos limites legais, o desenvolvedor não responde pelo conteúdo enviado pelo usuário, pela conduta do destinatário, por indisponibilidade de terceiros ou por danos decorrentes de uso contrário a estes termos. Nada nestes termos exclui direitos que não possam ser afastados pela legislação de defesa do consumidor.</p>
<h2>10. Privacidade</h2><p>O tratamento de informações é explicado na <a href="/apps/papum/privacidade.html">Política de Privacidade do PAPUM</a>.</p>
<h2>11. Alterações e legislação</h2><p>Estes termos podem ser atualizados para refletir mudanças no produto ou na legislação. Aplica-se a legislação brasileira, sem afastar foro ou direitos obrigatórios do consumidor.</p>
<h2>12. Contato</h2><p>Dúvidas podem ser enviadas para <a href="mailto:${contact}">${contact}</a>.</p>
</article>`;

const deletion = `<article class="document">
${meta}
<p class="notice"><strong>O PAPUM não cria contas de usuário.</strong> Portanto, não há uma conta PAPUM armazenada em servidor próprio para excluir.</p>
<h2>Apagar dados locais</h2><p>Preferências, créditos e estado de benefícios podem permanecer no dispositivo. Para removê-los no Android:</p><ol><li>Abra <strong>Configurações</strong>.</li><li>Acesse <strong>Aplicativos</strong>.</li><li>Selecione <strong>PAPUM</strong>.</li><li>Abra <strong>Armazenamento</strong>.</li><li>Use <strong>Limpar dados</strong> ou <strong>Limpar armazenamento</strong>.</li></ol><p>Desinstalar o aplicativo também remove seus dados locais, de acordo com o comportamento do Android e eventuais configurações de backup do dispositivo.</p>
<h2>Compras e assinaturas</h2><p>Compras e assinaturas são administradas pelo Google Play. Limpar dados do PAPUM não cancela uma assinatura. Para consultar ou cancelar, abra o Google Play, acesse <strong>Pagamentos e assinaturas</strong> e siga as opções da plataforma.</p>
<h2>Dados de terceiros</h2><p>Dados tratados de forma independente pelo Google, WhatsApp ou outro aplicativo escolhido pelo usuário devem ser administrados pelos controles e canais do respectivo fornecedor. O desenvolvedor do PAPUM não pode excluir diretamente esses dados.</p>
<h2>Solicitação de privacidade</h2><p>Se a solicitação não for resolvida pelos passos acima, escreva para <a href="mailto:${contact}">${contact}</a> e indique que se refere ao PAPUM. Não envie documento de identidade no primeiro contato. A necessidade de informação adicional será explicada se for indispensável para verificar a solicitação.</p>
<p><a class="button" href="/apps/papum/privacidade.html">Ver Política de Privacidade</a></p>
</article>`;

const legalCenter = `<section class="grid" aria-label="Documentos disponíveis">
<article class="card"><h2>PAPUM</h2><p>Documentos específicos do aplicativo Android.</p><p><a href="/apps/papum/privacidade.html">Privacidade</a> · <a href="/apps/papum/termos.html">Termos</a> · <a href="/apps/papum/exclusao-de-dados.html">Exclusão de dados</a></p></article>
<article class="card"><h2>Site</h2><p>Informações gerais sobre este domínio.</p><p><a href="/legal/privacidade.html">Privacidade do site</a> · <a href="/legal/cookies.html">Cookies</a> · <a href="/legal/termos.html">Termos gerais</a></p></article>
<article class="card"><h2>Direitos</h2><p>Como exercer direitos de proteção de dados.</p><p><a href="/legal/direitos-dos-titulares.html">Direitos dos Titulares</a></p></article>
</section><article class="document" style="margin-top:1rem"><h2>Contato de privacidade</h2><p>Daniel Spalla Magalhães é o responsável indicado pelos produtos listados neste Centro Jurídico. Envie dúvidas para <a href="mailto:${contact}">${contact}</a>.</p><p>As políticas são específicas para cada produto porque aplicativos diferentes podem usar dados, SDKs e permissões diferentes.</p></article>`;

const sitePrivacy = `<article class="document">${meta}<h2>1. Escopo</h2><p>Este aviso descreve o funcionamento do site <strong>danielspalla.com.br</strong>. As práticas do aplicativo PAPUM estão em sua <a href="/apps/papum/privacidade.html">política específica</a>.</p><h2>2. Funcionamento do site</h2><p>O site entrega páginas HTML estáticas e não possui cadastro, formulário ou banco de dados de visitantes. Não foi instalado código próprio de analytics, AdSense ou rastreamento nas páginas jurídicas.</p><h2>3. Dados técnicos de hospedagem</h2><p>GitHub Pages e Cloudflare participam da hospedagem, entrega e proteção do domínio. Como parte da operação da internet, esses fornecedores podem processar endereço IP, data e hora, URL solicitada, informações do navegador e registros de segurança conforme suas próprias políticas.</p><h2>4. Cookies</h2><p>O site não define cookies de aplicação para as páginas jurídicas. Recursos estritamente necessários de rede ou segurança eventualmente fornecidos pela infraestrutura podem seguir as políticas dos respectivos fornecedores. Veja a <a href="/legal/cookies.html">Política de Cookies</a>.</p><h2>5. Links externos</h2><p>Links para Google, WhatsApp e outros sites levam a serviços independentes. O tratamento realizado depois da navegação segue a política do destino.</p><h2>6. Direitos e contato</h2><p>Consulte <a href="/legal/direitos-dos-titulares.html">Direitos dos Titulares</a> ou escreva para <a href="mailto:${contact}">${contact}</a>.</p></article>`;

const generalTerms = `<article class="document">${meta}<h2>1. Uso do domínio</h2><p>Este domínio disponibiliza informações institucionais, jurídicas e de suporte sobre produtos de Daniel Spalla Magalhães. O acesso é livre e não exige cadastro.</p><h2>2. Conteúdo informativo</h2><p>Os textos procuram refletir o comportamento técnico auditado, mas não constituem consultoria jurídica individual nem promessa de conformidade absoluta.</p><h2>3. Uso adequado</h2><p>Não é permitido tentar interferir na disponibilidade do site, explorar falhas, automatizar tráfego abusivo ou reutilizar marcas e conteúdo em violação à legislação.</p><h2>4. Links e serviços externos</h2><p>Sites externos possuem termos próprios. A inclusão de link não significa controle sobre o serviço de destino.</p><h2>5. Disponibilidade</h2><p>O site pode ser atualizado, movido ou temporariamente interrompido. As URLs oficiais dos produtos serão preservadas sempre que tecnicamente possível.</p><h2>6. Contato</h2><p>Escreva para <a href="mailto:${contact}">${contact}</a>.</p></article>`;

const cookies = `<article class="document">${meta}<h2>1. Situação atual</h2><p>As páginas jurídicas deste domínio são HTML estático. Não há banner de cookies porque não foi identificado uso próprio de cookies não essenciais, analytics ou publicidade nessas páginas.</p><h2>2. Infraestrutura</h2><p>GitHub Pages e Cloudflare entregam e protegem o site. Esses fornecedores podem usar recursos técnicos estritamente necessários, registros de rede ou mecanismos de segurança conforme suas políticas e a configuração da infraestrutura.</p><h2>3. Links externos</h2><p>Ao abrir um link para outro site, o destino poderá usar cookies de acordo com sua própria política. Esses cookies não são definidos por esta página.</p><h2>4. Mudanças futuras</h2><p>Se analytics, publicidade ou cookies não essenciais forem adicionados, esta política e os mecanismos de escolha serão revisados antes ou junto da ativação.</p><h2>5. Contato</h2><p>Dúvidas: <a href="mailto:${contact}">${contact}</a>.</p></article>`;

const rights = `<article class="document">${meta}<h2>Seus direitos</h2><p>A legislação aplicável, incluindo a LGPD, pode assegurar confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação em situações cabíveis, portabilidade quando regulamentada, informação sobre compartilhamento, revogação do consentimento, oposição e revisão de decisões automatizadas.</p><h2>Como solicitar</h2><p>Envie a solicitação para <a href="mailto:${contact}">${contact}</a>, indique o produto e descreva objetivamente o pedido. Não envie documento ou dado sensível no primeiro contato. Se for necessário confirmar identidade, será solicitado apenas o mínimo adequado ao risco.</p><h2>Limites práticos</h2><p>O PAPUM não possui conta nem banco próprio de perfis. Dados guardados somente no dispositivo devem ser apagados pelo próprio usuário. Dados mantidos por Google, WhatsApp ou outros controladores independentes precisam ser tratados nos canais desses fornecedores.</p><h2>Prazo e resposta</h2><p>A solicitação será confirmada e analisada conforme a legislação aplicável. Pedidos manifestamente excessivos, impossíveis de verificar ou referentes exclusivamente a terceiros poderão exigir esclarecimento ou encaminhamento ao fornecedor responsável.</p><h2>Autoridade competente</h2><p>Se a questão não for resolvida, o titular pode conhecer os canais da <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares">Autoridade Nacional de Proteção de Dados</a>.</p></article>`;

const compatibility = `<article class="document">${meta}<h2>Endereço atualizado</h2><p class="notice">Esta rota antiga foi mantida por compatibilidade. A política oficial e atual do PAPUM está disponível no endereço abaixo, com conteúdo HTML acessível sem JavaScript.</p><p><a class="button" href="/apps/papum/privacidade.html">Abrir Política de Privacidade do PAPUM</a></p><p>Contato: <a href="mailto:${contact}">${contact}</a>.</p></article>`;

const pages = [
  ["index.html", page({ title: "Política de Privacidade do PAPUM", subtitle: "Aplicativo Android PAPUM", route: "/", current: "/apps/papum/privacidade.html", canonical: `${domain}/`, description: "Política de Privacidade do aplicativo PAPUM.", body: papumPrivacy })],
  ["paginas/index.html", page({ title: "Política de Privacidade do PAPUM", subtitle: "Página de compatibilidade", route: "/paginas/", current: "/apps/papum/privacidade.html", body: compatibility })],
  ["legal/index.html", page({ title: "Centro Jurídico", subtitle: "Privacidade, termos e direitos para cada produto", route: "/legal/", body: legalCenter })],
  ["legal/privacidade.html", page({ title: "Aviso de Privacidade do Site", subtitle: "danielspalla.com.br", route: "/legal/privacidade.html", body: sitePrivacy })],
  ["legal/termos.html", page({ title: "Termos Gerais do Site", subtitle: "Condições de uso de danielspalla.com.br", route: "/legal/termos.html", body: generalTerms })],
  ["legal/cookies.html", page({ title: "Política de Cookies", subtitle: "Situação atual das páginas jurídicas", route: "/legal/cookies.html", body: cookies })],
  ["legal/direitos-dos-titulares.html", page({ title: "Direitos dos Titulares", subtitle: "Como exercer direitos relacionados a dados pessoais", route: "/legal/direitos-dos-titulares.html", current: "/legal/direitos-dos-titulares.html", body: rights })],
  ["apps/papum/privacidade.html", page({ title: "Política de Privacidade do PAPUM", subtitle: "Aplicativo Android PAPUM", route: "/apps/papum/privacidade.html", current: "/apps/papum/privacidade.html", body: papumPrivacy })],
  ["apps/papum/termos.html", page({ title: "Termos de Uso do PAPUM", subtitle: "Condições do aplicativo Android", route: "/apps/papum/termos.html", current: "/apps/papum/termos.html", body: papumTerms })],
  ["apps/papum/exclusao-de-dados.html", page({ title: "Exclusão de Dados do PAPUM", subtitle: "Dados locais, compras e serviços de terceiros", route: "/apps/papum/exclusao-de-dados.html", body: deletion })]
];

for (const [file, content] of pages) {
  const target = path.join(root, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

const sitemapRoutes = ["/", "/legal/", "/legal/privacidade.html", "/legal/termos.html", "/legal/cookies.html", "/legal/direitos-dos-titulares.html", "/apps/papum/privacidade.html", "/apps/papum/termos.html", "/apps/papum/exclusao-de-dados.html"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(route => `  <url><loc>${domain}${route}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(root, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n`, "utf8");

console.log(`Centro Jurídico gerado: ${pages.length} páginas públicas.`);
