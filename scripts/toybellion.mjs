import { privacyText } from "./toybellion-privacy.mjs";

const base = "/apps/toybellion/";
const media = base + "media/";
const icons = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  pad: '<path d="M8 5c-3 0-4.5 1-5.4 5l-1.1 6.3C1 20 4 21 6 19l3-3h6l3 3c2 2 5 1 4.5-2.7L21.4 10C20.5 6 19 5 16 5Z"/><path d="M7.5 9v4M5.5 11h4m5.5.8h.1m2.3-2.5h.1"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  shield: '<path d="M12 2 3 6v6q1 6 9 10 8-4 9-10V6Z"/><path d="m8 12 3 3 5-6"/>'
};
const icon = name => `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const star = `<img src="${media}star.png" alt="" width="24" height="23">`;
const units = [
  ["Soldadinho", "Toy Soldier", "Dispara sem parar contra o primeiro ZumbiToy que se aproxima. É a primeira peça da sua defesa.", "Fires rapid shots at approaching ZumbiToys. Your defense starts with this little recruit."],
  ["Bombeiro", "Firefighter", "Usa um jato de chamas de perto. É a última surpresa para quem chega à muralha.", "Turns up the heat at close range. One last surprise for anyone who reaches the wall."],
  ["Robô elétrico", "Electric Robot", "Solta uma descarga que salta de um inimigo para outro. Quanto mais juntos, melhor.", "Sends a bolt of electricity jumping between enemies. The tighter the pack, the better."],
  ["Astronauta", "Astronaut", "Lança mísseis de longo alcance. Começa a atacar enquanto a horda ainda está longe.", "Launches long-range missiles at the horde while it’s still far from the wall."],
  ["Arqueiro", "Archer", "Dispara flechas que atravessam os inimigos. Uma fila de ZumbiToys é o alvo perfeito.", "Fires arrows that pierce enemies. A line of ZumbiToys makes the perfect target."],
  ["Urso", "Bear", "Entra para a equipe depois da vitória no Tapete. Usa o escudo para proteger a barricada.", "Joins the team after your first victory on the Rug. Uses his shield to protect the barricade."],
  ["Mecânico", "Mechanic", "Conserta a muralha aos poucos e acelera os brinquedos vizinhos. Escolha bem onde colocá-lo.", "Repairs the wall over time and speeds up nearby toys. Pick his spot carefully."],
  ["Trem blindado", "Armored Train", "Bombardeia grupos de ZumbiToys. Reserve espaço na formação para o canhão sobre rodas.", "Bombards groups of ZumbiToys. Make room in your formation for this cannon on wheels."]
];
const shots = [
  ["formation", "Formação", "Formation", "Encaixe os defensores nos espaços livres antes da próxima onda.", "Fit your defenders into free spaces before the next wave."],
  ["clash", "Primeiro ataque", "Under attack", "A horda avança pelo tapete. A equipe dispara atrás da barricada.", "The horde advances across the rug. Your team fires from behind the barricade."],
  ["upgrades", "Melhorias", "Upgrades", "Reforce a muralha, abra espaço ou aumente a velocidade dos disparos.", "Strengthen the wall, make room or increase your firing speed."],
  ["aim", "Bomba", "Bomb", "Escolha onde a bomba vai cair e espere a recarga para usar outra.", "Choose a landing spot for the bomb and let it recharge before using another."],
  ["boss", "Rei de Pelúcia", "Plush King", "A décima onda do Tapete traz o maior desafio da equipe.", "The tenth wave on the Rug brings the team’s biggest challenge."]
];

export function toybellionPages(product, site, locale) {
  const pt = locale === "pt-BR";
  const t = (a, b) => pt ? a : b;
  const { home, privacy } = product.routes[locale];
  const contact = product.contacts.privacy;
  const policy = t("Política de Privacidade", "Privacy Policy");
  const section = (id, name) => `<a href="${home}#${id}">${name}</a>`;
  const email = `<a href="mailto:${contact}?subject=Toybellion">${contact}</a>`;
  const eyebrow = title => `<p class="kicker">${star}${title}</p>`;
  function layout(kind, description, body) {
    const legal = kind === "privacy";
    const title = (legal ? policy + " | " : "") + product.name;
    const route = lang => product.routes[lang][kind];
    const alt = (lang, dest = lang) => `<link rel="alternate" hreflang="${lang}" href="${site.domain}${route(dest)}">`;
    const language = lang => `<a lang="${lang}" href="${route(lang)}"${locale === lang ? ' aria-current="page"' : ''}>${lang === "pt-BR" ? "Português" : "English"}</a>`;
    return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#071936">
  <link rel="canonical" href="${site.domain}${route(locale)}">
  ${alt("pt-BR")}
  ${alt("en")}
  ${alt("x-default","pt-BR")}
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${site.domain}${route(locale)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${site.domain}${media}quarto.webp">
  <link rel="icon" type="image/png" href="${media}star.png">
  <link rel="preload" href="${media}lilita-one-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}game.css">
  <script src="${base}game.js" defer></script>
</head>
<body${legal ? ' class="policy"' : ''}>
<a class="skip" href="#main">${t("Ir para o conteúdo","Skip to content")}</a>
<header>
  <div class="bar wrap">
    <a class="brand" href="${home}"><span><img alt="" width="70" height="70" src="${media}unit-0.webp"></span>Toybellion</a>
    <nav id="nav" aria-label="${t("Navegação principal","Main navigation")}">
      ${section("jogo",t("O jogo","The game"))}
      ${section("defensores",t("Defensores","Defenders"))}
      ${section("galeria",t("Galeria","Gallery"))}
      <a href="${privacy}"${legal ? ' aria-current="page"' : ''}>${t("Privacidade","Privacy")}</a>
    </nav>
    <div class="languages">${icon("globe")}<a href="${route("pt-BR")}" aria-label="Português" lang="pt-BR" ${pt?'aria-current="page"':''}>PT</a><a href="${route("en")}" aria-label="English" lang="en" ${pt?'':'aria-current="page"'}>EN</a></div>
    <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon("menu")}${icon("close")}</button>
  </div>
</header>
<main id="main">${body}</main>
<footer>
  <div class="wrap">
    <a href="${home}"><img alt="${product.name}" width="154" height="77" src="${media}toybellion.webp" loading="lazy"></a>
    <div><a href="${privacy}">${icon("shield")}${policy}</a><br>${email}</div>
    <div><nav class="language-switcher" aria-label="${t("Idioma","Language")}">${language("pt-BR")} | ${language("en")}</nav>
    <a href="${t("/","/en/")}">© ${site.owner}</a></div>
  </div>
</footer>
</body>
</html>\n`;
  }
  const gallery = shots.map(([file,ptName,enName,ptAlt,enAlt]) => `
      <a class="shot" href="${media}${file}.webp" data-caption="${t(ptAlt,enAlt)}">
        <img loading="lazy" width="414" height="900" src="${media}${file}.webp" alt="${t(ptAlt,enAlt)}">
        <span>${t(ptName,enName)} ${icon("zoom")}</span>
      </a>`).join("");
  const team = units.map(([name, en, desc, enDesc], i) => `
        <button type="button" aria-pressed="${i===0}" aria-label="${t(name,en)}" data-bio="${t(desc,enDesc)}">
          <img width="90" height="90" src="${media}unit-${i}.webp" alt="" loading="lazy">
        </button>`).join("");
  const game = `
<section class="hero">
  <img class="scene" fetchpriority="high" src="${media}quarto.webp" srcset="${media}quarto-sm.webp 950w, ${media}quarto.webp 1881w" sizes="100vw" width="1881" height="836" alt="">
  <div class="headline">
    <h1><img fetchpriority="high" src="${media}toybellion.webp" width="1260" height="630" alt="${product.name}"></h1>
    <p>${t('Defenda o quarto dos <em>ZumbiToys!</em>','Defend the room from the <em>ZumbiToys!</em>')}</p>
    <a class="cta" href="#jogo">${icon("pad")}${t("Conheça o jogo","Explore the game")}</a>
  </div>
</section>
<div class="bricks" aria-hidden="true"></div>
<section class="mission" id="jogo">
  <div class="wrap split">
    <div class="intro">
      ${eyebrow(t("A missão","Your mission"))}
      <h2>${t('A batalha começa <em>no tapete!</em>','The battle starts <em>on the rug!</em>')}</h2>
      <p>${t("A caixa de música tocou sozinha. Um a um, os brinquedos abriram os olhos vermelhos. Agora os ZumbiToys marcham em direção à sua barricada.", "The music box started playing on its own. One by one, the toys opened glowing red eyes. Now the ZumbiToys are marching straight for your barricade.")}</p>
      <p>${t("Encaixe os defensores na grade e junte dois iguais do mesmo nível para criar um mais forte. Resista a dez ondas e enfrente o Rei de Pelúcia para liberar a Pista.", "Fit defenders into the grid and merge two identical toys of the same level to make a stronger one. Survive ten waves and take on the Plush King to unlock the Track.")}</p>
      <p class="status"><span aria-hidden="true"></span>${t("Em desenvolvimento para Android","In development for Android")}</p>
    </div>
    <div class="screens" aria-hidden="true">
      <img src="${media}formation.webp" width="414" height="900" alt="">
      <img src="${media}clash.webp" width="414" height="900" alt="">
    </div>
  </div>
</section>
<section id="defensores" class="team">
  <div class="wrap">
    ${eyebrow(t("Defensores","Defenders"))}
    <h2>${t('Conheça a <em>tropa</em>', 'Meet the <em>squad</em>')}</h2>
    <div class="lineup">
      <div class="stage"><img id="character" loading="lazy" width="380" height="380" src="${media}unit-0.webp" alt=""></div>
      <div class="team-info">
        <div aria-live="polite" aria-atomic="true"><h3 id="name">${units[0][pt?0:1]}</h3><p id="bio">${units[0][pt?2:3]}</p></div>
        <div class="roster" role="group" aria-label="${t("Escolha um defensor","Choose a defender")}">${team}
        </div>
      </div>
    </div>
    <noscript><ul>${units.map(u=>`<li>${u[pt?0:1]} · ${u[pt?2:3]}</li>`).join("")}</ul></noscript>
  </div>
</section>
<section id="galeria" class="gallery">
  <div class="wrap">
    ${eyebrow(t("Galeria","Gallery"))}
    <h2>${t('Dentro da <em>batalha</em>','Inside the <em>battle</em>')}</h2>
    <div class="shots">${gallery}
    </div>
  </div>
  <dialog aria-labelledby="shot-title" aria-describedby="caption">
    <div class="viewer">
      <div class="view-title"><h3 id="shot-title"></h3><button id="close" aria-label="${t("Fechar","Close")}">${icon("close")}</button></div>
      <img id="large" width="414" height="900" src="${media}formation.webp" alt="">
      <p id="caption" aria-live="polite"></p>
      <div class="controls"><button id="prev">${t("Anterior","Previous")}</button><span id="position"></span><button id="next">${t("Próxima","Next")}</button></div>
    </div>
  </dialog>
</section>`;
  const date = new Intl.DateTimeFormat(locale, {dateStyle:"long", timeZone:"UTC"}).format(new Date(product.effectiveDate));
  const legal = `
<div class="banner">
  <div class="wrap"><a href="${home}"><img width="270" height="135" src="${media}toybellion.webp" alt="${product.name}"></a>
    <h1>${policy}</h1>
    <p>Android · ${t("Política","Policy")} v${product.version} · ${date}</p>
  </div>
</div>
<div class="bricks" aria-hidden="true"></div>
<article>
  ${privacyText({pt, email, owner:site.owner, title:product.name, sitePrivacy:site.routes[locale].sitePrivacy}).trim()}
  <a class="cta" href="${home}">${icon("pad")}${t("Site do jogo","Game website")}</a>
</article>`;
  return [
    [home, layout("home", t("Monte sua tropa, combine brinquedos e defenda o quarto dos ZumbiToys neste jogo de estratégia para Android.", "Build your squad, merge toys and defend the bedroom from the ZumbiToys in this Android strategy game."),game)],
    [privacy, layout("privacy", t("Entenda o progresso local, a proteção de crianças, os anúncios opcionais e como exercer seus direitos no Toybellion.", "Learn about saved progress, children’s privacy, optional ads and your rights in Toybellion."),legal)]
  ];
}
