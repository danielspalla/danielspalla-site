# danielspalla-site

Site estático preparado para GitHub Pages.

## Arquivos principais

- `index.html`: página principal com os projetos PAPUM, BubbleScape, Pequenos Mundos e NetDoc.
- `en/index.html`: versão em inglês da página principal.
- `apps/papum/privacidade.html`: política completa do PAPUM, preservada para o Google Play.
- `apps/bubblescape/privacidade.html`: política do BubbleScape.
- `css/home.css`: estilos exclusivos da página principal.
- `ads.txt`: arquivo exigido pelo Google AdSense.
- `app-ads.txt`: arquivo para apps/AdMob, caso seja necessário.
- `CNAME`: domínio personalizado para GitHub Pages.
- `robots.txt`: instruções para mecanismos de busca.
- `sitemap.xml`: mapa do site.
- `css/style.css`: estilos visuais.
- `js/script.js`: scripts opcionais.
- `imagens/`: pasta para imagens.

## Publicação no GitHub Pages

1. Crie um repositório no GitHub chamado `danielspalla-site`.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Vá em Settings > Pages.
4. Em Source, escolha `Deploy from a branch`.
5. Escolha branch `main` e pasta `/root`.
6. Salve.
7. Em Custom domain, use `www.danielspalla.com.br`.

## DNS recomendado na Cloudflare

Para GitHub Pages, crie estes registros:

A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
CNAME www   SEU_USUARIO.github.io

Depois teste:

https://www.danielspalla.com.br/ads.txt

## Desenvolvimento local

Na raiz do repositório, execute `python3 -m http.server 8000`.
Não há dependências npm para instalar.

`npm run legal:build` atualiza os documentos jurídicos e o sitemap,
sem sobrescrever as páginas iniciais (`index.html` e `en/index.html`).
`npm run legal:check` valida as páginas. Há seis erros anteriores à troca
na home: as duas políticas do BubbleScape não têm hreflang x-default e
não constam no sitemap. O BubbleScape ainda não está no inventário do gerador.

## Endereço da política no Google Play

A página inicial agora apresenta os projetos. Se a ficha do PAPUM no
Play Console usava a raiz do site como política de privacidade, atualize
o campo para o endereço permanente abaixo antes de publicar a nova home:

https://www.danielspalla.com.br/apps/papum/privacidade.html

O conteúdo integral da política anterior foi preservado nesse endereço.
A rota /paginas/ continua funcionando como página de compatibilidade.
Pequenos Mundos e NetDoc são apresentados como ainda não publicados;
os cartões não incluem links de download ou funcionalidades não confirmadas.
