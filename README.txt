# danielspalla-site

Site estático preparado para GitHub Pages.

## Arquivos principais

- `index.html`: página principal com a Política de Privacidade.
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
