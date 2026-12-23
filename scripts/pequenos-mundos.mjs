const media = '/apps/pequenos-mundos/media/';
export function worldsHome(p, site, lang) {
  const pt = lang === 'pt-BR';
  const r = p.routes[lang], br = p.routes['pt-BR'].home, en = p.routes.en.home;
  const desc = pt ? 'Role o cubinho, combine as cores e recupere a carga perdida pelo espaço.' : 'Roll the cube, match the colors and recover the cargo scattered across space.';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Pequenos Mundos — ${pt ? 'A Grande Entrega' : 'The Great Delivery'} | Daniel Spalla</title>
<meta name="description" content="${desc}" />
<link rel="canonical" href="${site.domain}${r.home}" />
<link rel="alternate" hreflang="pt-BR" href="${site.domain}${br}" />
<link rel="alternate" hreflang="en" href="${site.domain}${en}" />
<link rel="alternate" hreflang="x-default" href="${site.domain}${br}" />
<link rel="icon" href="${media}icone.png" />
<meta property="og:image" content="${site.domain}${media}entrega.png" />
<link rel="stylesheet" href="/apps/pequenos-mundos/planetas.css" />
</head>
<body>
<header><a href="${pt ? '/' : '/en/'}"><span aria-hidden="true">←</span> Daniel Spalla</a>
<nav class="language-switcher"><a href="${br}" lang="pt-BR"${pt?' aria-current="page"':''}>Português</a> | <a href="${en}" lang="en"${pt?'':' aria-current="page"'}>English</a></nav></header>
<main>
<section class="hero">
<img src="${media}entrega.png" width="1024" height="500" alt="${pt?'O cubinho e sua nave de entregas entre os planetas':'The cube and its delivery ship among the planets'}" />
<div><p class="tag">Android · ${pt?'Quebra-cabeça 3D':'3D puzzle'}</p>
<h1>Pequenos <span>Mundos</span></h1>
<p>${desc}</p><a class="jump" href="#jogar">${pt?'Como jogar':'How to play'} <span aria-hidden="true">↓</span></a></div>
</section>
<section id="jogar">
<div><p class="tag">${pt?'A grande entrega':'The great delivery'}</p>
<h2>${pt?'Qual cor vai tocar o chão?':'Which color will land next?'}</h2>
<p>${pt?'Um asteroide espalhou as esferas da nave. Para recuperá-las, deslize o dedo e role o cubinho. Uma volta a mais pode colocar a cor certa embaixo dele.':'An asteroid scattered the ship’s cargo. Swipe to roll the cube and collect the spheres. One extra turn can bring the right color to the bottom.'}</p>
<ol>${(pt?['Observe a cor da esfera e a posição das faces.','Combine a face de baixo com a esfera para guardá-la no cubinho.','Leve a carga até o portal. Tente de novo para melhorar sua rota.']:['Check the sphere’s color and the faces of the cube.','Match the bottom face to the sphere to tuck it inside the cube.','Carry the cargo to the portal. Play again to improve your route.']).map(s=>'<li>'+s+'</li>').join('')}</ol>
<p>${pt?'Nas Ilhas, a maré muda as pontes. No Mundo dos Doces, o glacê pode ser o único caminho até a saída.':'On the Islands, tides change the bridges. In the Candy World, icing can be the only way to the exit.'}</p></div>
<figure><img loading="lazy" src="${media}ilhas.png" width="1080" height="1920" alt="${pt?'Tela do jogo no Mundo das Ilhas':'Islands gameplay in Portuguese'}" /><figcaption>${pt?'Mundo das Ilhas':'Island World'}</figcaption></figure>
</section>
</main>
<footer><strong>Pequenos Mundos</strong><a href="${r.privacy}">${pt?'Política de privacidade':'Privacy policy'}</a><a href="${r.deletion}">${pt?'Excluir conta e dados':'Delete account and data'}</a><a href="mailto:${p.contacts.support}">${pt?'Suporte':'Support'}</a></footer>
</body></html>`;
}

export function worldsDocument(product, site, lang, kind) {
  const pt=lang==='pt-BR', links=product.routes[lang], mail=product.contacts.privacy;
  const request='<a href="mailto:'+mail+'?subject=Pequenos%20Mundos%20-%20'+(pt?'Exclus%C3%A3o%20de%20conta':'Account%20deletion')+'">'+mail+'</a>';
  const heading = pt ? 'Excluir conta e dados' : 'Delete account and data';
  const support = '<a href="mailto:'+mail+'">'+mail+'</a>';
  const profile = pt ? `<p>Daniel Spalla Magalhães é o responsável pelo jogo Pequenos Mundos para Android (<code>${product.packageId}</code>). Para falar sobre seus dados, escreva para ${support}.</p>` : `<p>Daniel Spalla Magalhães is responsible for Pequenos Mundos on Android (<code>${product.packageId}</code>). For privacy questions, contact ${support}.</p>`;
  const deletion = pt ? `
<h2>Solicite a exclusão por e-mail</h2>
<p>Você pode fazer o pedido sem reinstalar Pequenos Mundos. Um responsável também pode solicitar a exclusão dos dados de uma criança.</p>
<ol><li>Escreva para ${request} com o assunto “Pequenos Mundos — exclusão de conta”.</li>
<li>Informe se quer apagar a conta inteira ou apenas parte dos dados, como os recordes. Se souber, inclua o identificador de jogador. Se não souber, informe o apelido para iniciarmos a localização do perfil.</li>
<li>Aguarde a resposta para verificarmos a titularidade antes da remoção. Nunca envie senha, código de login, token ou dados de pagamento.</li></ol>
<h2>O que acontece com os dados?</h2>
<p>O pedido de exclusão integral abrange a identidade do jogo nos serviços Unity, o perfil, as partidas e os recordes associados sob controle do desenvolvedor. Após a verificação, a remoção é processada nos serviços correspondentes. Isso pode impedir a recuperação do progresso online. Dados necessários ao cumprimento de obrigações legais, à prevenção de fraude ou à solução de disputas poderão ser mantidos somente pelo tempo necessário a essas finalidades. Você pode pedir pelo mesmo canal informações sobre o andamento, o prazo e eventuais retenções aplicáveis ao seu caso.</p>
<h2>Progresso local e conta Google</h2>
<p>Limpar o armazenamento de Pequenos Mundos nas configurações do Android remove a cópia local e pode causar perda de progresso. Isso não solicita a exclusão do perfil online. Desconectar a conta também não apaga o perfil. Para gerenciar os dados salvos pelo Google Play Games, consulte <a href="https://support.google.com/googleplay/answer/9130646?hl=pt-BR">as instruções do Google</a>. A solicitação ao desenvolvedor não apaga sua Conta Google nem o histórico de compras mantido pelo Google Play.</p>
<p><a href="${links.privacy}">Política de privacidade do Pequenos Mundos</a></p>` : `
<h2>Request deletion by email</h2>
<p>You can request deletion without reinstalling Pequenos Mundos. A parent or guardian can also request deletion on behalf of a child.</p>
<ol><li>Email ${request} with the subject “Pequenos Mundos — account deletion”.</li>
<li>Specify whether you want to delete the account or only certain data, such as scores. Include your player ID if known. Otherwise, provide your nickname to help locate your profile.</li>
<li>Wait for a reply to verify ownership before removal. Never send a password, login code, token or payment details.</li></ol>
<h2>What happens to the data?</h2>
<p>Full account deletion covers the game identity on Unity services, profile, sessions and scores under the developer’s control. After verification, deletion is processed in each relevant service. This may prevent recovery of online progress. Records needed to meet legal obligations, prevent fraud or resolve disputes may be retained only as long as required for those purposes. Use the same email to ask about progress, timing and any retention that applies to your case.</p>
<h2>Device data and your Google Account</h2>
<p>Clearing game storage in Android settings removes the local copy and may cause loss of progress. Neither clearing storage nor signing out requests deletion of the online profile. To manage Google Play Games data, see <a href="https://support.google.com/googleplay/answer/9130646?hl=en">Google’s instructions</a>. A request to the developer does not delete your Google Account or Google Play purchase history.</p>
<p><a href="${links.privacy}">Pequenos Mundos privacy policy</a></p>`;
  const privacy=pt?`
<h2>Campanha e progresso</h2>
<p>A campanha pode ser jogada sem entrar em uma conta. O jogo guarda no aparelho as fases, estrelas, movimentos, moedas, ajudas, itens e preferências. Recursos de rede, como os anúncios, podem tratar dados técnicos mesmo quando você joga sem login.</p>
<h2>Conta, ranking e sincronização</h2>
<p>Se você se conectar ao Google Play Games, o jogo usa um código de autorização, identificadores do jogador e dados de sessão para autenticar o perfil nos serviços da Unity. O nome de jogador e a imagem de perfil podem ser consultados para exibição. Ao participar do ranking, seu nome público, pontuação e colocação podem ser vistos por outros jogadores. Use um apelido sem dados pessoais.</p>
<p>Para validar partidas e evitar fraudes, os serviços Unity Authentication, Cloud Code, Cloud Save e Leaderboards podem processar identificadores, fase, comandos, tempos, resultados e informações técnicas de conexão. Se ativar a sincronização do progresso, uma cópia também poderá ser armazenada nos jogos salvos do Google Play Games.</p>
<h2>Anúncios e compras</h2>
<p>O jogo oferece anúncios com recompensa. O Google Mobile Ads (AdMob) e a plataforma de consentimento do Google (UMP) podem tratar endereço IP, localização aproximada inferida, identificadores do aparelho e de publicidade, interações com anúncios, diagnósticos e escolhas de privacidade para exibir e medir anúncios, registrar preferências, detectar fraude e corrigir falhas. As opções dependem da região e das configurações aplicáveis.</p>
<p>Quando há compras disponíveis, o Google Play processa o pagamento. O jogo pode guardar identificadores de produto, comprovante e estado da compra para verificar e restaurar benefícios. O desenvolvedor não recebe o número completo do cartão.</p>
<h2>Uso, proteção e conservação</h2>
<p>O tratamento depende da finalidade, como prestar os recursos solicitados, atender obrigações legais, proteger a integridade das partidas e obter consentimento quando necessário. Os provedores Google e Unity podem processar informações em outros países. Consulte as políticas do <a href="https://policies.google.com/privacy?hl=pt-BR">Google</a> e da <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a>. Evite compartilhar o acesso ao seu aparelho ou à sua conta.</p>
<p>O progresso local permanece até ser substituído ou apagado. Os dados online são mantidos enquanto necessários para a conta e os recursos escolhidos, sujeitos à exclusão e às retenções indicadas na página de solicitação. Ao falar com o suporte, seu e-mail e o conteúdo da mensagem são usados para atender e acompanhar o pedido, pelo tempo necessário ao atendimento e ao cumprimento de obrigações legais.</p>
<h2>Crianças e responsáveis</h2>
<p>Responsáveis devem acompanhar o uso de recursos online, publicidade e compras. Não inclua nome real, idade, escola ou contato da criança no apelido público. Para consultar ou pedir a remoção dos dados de um menor, entre em contato pelo canal abaixo.</p>
<h2>Seus direitos</h2>
<p>Para solicitar acesso, correção, informações sobre compartilhamento, revogação de consentimento ou exclusão, escreva para ${support}. Poderemos verificar sua identidade para proteger a conta. <a href="${links.deletion}">${heading}</a>.</p>`:`
<h2>Campaign and progress</h2>
<p>You can play the campaign without signing in. The game stores levels, stars, moves, coins, hints, items and preferences on your device. Network features such as ads may process technical information even when you play without signing in.</p>
<h2>Account, leaderboards and sync</h2>
<p>If you connect to Google Play Games, the game uses an authorization code, player identifiers and session data to authenticate your profile with Unity services. Your player name and profile image may be retrieved for display. When you enter the leaderboards, other players may see your public name, result and rank. Use a nickname without personal information.</p>
<p>Unity Authentication, Cloud Code, Cloud Save and Leaderboards may process player IDs, levels, moves, times, results and connection details to validate sessions and prevent fraud. If you enable sync, a copy of your progress may also be stored in Google Play Games Saved Games.</p>
<h2>Ads and purchases</h2>
<p>The game offers rewarded ads. Google Mobile Ads (AdMob) and Google’s consent platform (UMP) may process IP addresses, inferred approximate location, device and advertising identifiers, ad interactions, diagnostic information and privacy choices to show and measure ads, record preferences, detect fraud and fix issues. Options depend on your region and settings.</p>
<p>When purchases are available, Google Play processes payment. The game may store product IDs, receipts and purchase status to verify and restore benefits. The developer does not receive your full card number.</p>
<h2>Use, security and retention</h2>
<p>Processing depends on the purpose, including providing requested features, meeting legal obligations, protecting fair play and obtaining consent when required. Google and Unity may process information in other countries. See the privacy policies of <a href="https://policies.google.com/privacy?hl=en">Google</a> and <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a>. Protect access to your device and account.</p>
<p>Local progress remains until replaced or deleted. Online data is kept as needed for the account and selected features, subject to deletion and the retention exceptions on the request page. When you contact support, your email and message are used to handle and track the request for as long as necessary to provide support and meet legal obligations.</p>
<h2>Children and guardians</h2>
<p>Parents and guardians should supervise online features, ads and purchases. Keep a child’s name, age, school and contact details out of public nicknames. To ask about or request deletion of a minor’s data, use the contact below.</p>
<h2>Your rights</h2>
<p>To request access, correction, details of sharing, withdrawal of consent or deletion, write to ${support}. We may verify your identity to protect the account. <a href="${links.deletion}">${heading}</a>.</p>`;
  return profile+(kind==='privacy'?privacy:deletion);
}
