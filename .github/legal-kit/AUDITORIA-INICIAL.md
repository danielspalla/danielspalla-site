# Auditoria inicial do Centro Jurídico

Data da auditoria: 17 de julho de 2026
Responsável técnico: Codex, com revisão final do proprietário
Status: implementação aplicada ao checkout oficial; publicação pendente de revisão e integração do pull request

## Escopo encontrado

- Domínio publicado: `https://www.danielspalla.com.br/`.
- Hospedagem observada: GitHub Pages, com Cloudflare na frente do domínio.
- Repositório oficial: `https://github.com/danielspalla/danielspalla-site`.
- Checkout usado para a publicação: `C:\Users\spall\Documents\sites\danielspalla-site`.
- Tecnologia: HTML, CSS e JavaScript estáticos, sem Jekyll, React, Vite ou gerenciador de dependências.
- Publicação descrita no `README.txt`: branch `main`, pasta `/root`, usando GitHub Pages.
- Branch padrão confirmada: `main`. Commit-base auditado do site: `599bafc89addb0b0593b332ef94bb6382a601c9f`.
- Situação pública verificada em 17 de julho de 2026: página raiz, `app-ads.txt`, `robots.txt` e `sitemap.xml` retornaram HTTP 200 por HTTPS.

## Rota pública e contradições encontradas

- A política atualmente cadastrada aparenta ser a própria raiz: `https://www.danielspalla.com.br/`.
- A raiz e `paginas/index.html` publicavam uma política duplicada para “PAPUM CHAT”.
- O texto dizia coletar nome de usuário, e-mail, foto, IP e mensagens e tratava exclusão de conta, embora o aplicativo auditado não implemente cadastro ou conta.
- O contato público encontrado foi `suporte@papumchat.com`. A existência pública foi confirmada; a entregabilidade da caixa postal não foi testada.

## Código do PAPUM auditado

- Código localizado em `C:\Users\spall\Documents\Papum\WidgetZap`.
- Evidência de correspondência: package ID `br.com.danielspalla.papumchat`, nome exibido “Papum” e publisher AdMob `pub-7096151601829611`, igual ao `app-ads.txt`.
- Estado Git do app: repositório sem commit inicial (`HEAD` inexistente), sem remoto e com muitos arquivos já preparados/modificados. Nenhum arquivo do app será alterado nesta tarefa.

### SDKs e serviços confirmados

- Google Mobile Ads SDK / AdMob, versão detectada no Gradle: `23.6.0`.
- Google Play Billing Library, versão detectada: `8.3.0`.
- Google Play In-App Review, versão detectada: `2.0.2`.
- AndroidX, Material Components, Country Code Picker e bibliotecas utilitárias.
- Existe artefato `firebase-crashlytics-buildtools` e arquivo `google-services.json`, mas não foram encontrados o plugin Google Services aplicado nem SDKs de runtime do Firebase Analytics ou Crashlytics. Analytics está comentado. Não declarar Firebase/Analytics como coleta ativa sem teste do artefato publicado.
- Dependências AndroidX Biometric existem, mas não foi encontrado uso da API biométrica no código-fonte auditado.

### Funcionalidades e tratamento observados

- Não há criação de conta, autenticação ou banco remoto próprio no código auditado.
- O usuário informa localmente número de telefone e mensagem opcional; o app abre uma URL do WhatsApp por ação do usuário. Não foi encontrada transmissão desses campos ao desenvolvedor.
- O usuário pode selecionar imagens/arquivos e compartilhá-los por intents do Android com aplicativos escolhidos. Não foi encontrado upload para servidor próprio.
- Créditos, estado de assinatura e preferências funcionais são guardados localmente em `SharedPreferences`.
- O app oferece compras avulsas e assinaturas, processadas pelo Google Play. O desenvolvedor não recebe os dados completos do cartão.
- AdMob é inicializado para usuários sem assinatura ativa. Não foi encontrada integração do Google User Messaging Platform ou outra CMP no código auditado.

### Permissões declaradas

- `android.permission.INTERNET`.
- `com.android.vending.BILLING`.
- `android.permission.READ_EXTERNAL_STORAGE`, limitada a Android 12L/API 32 ou anterior.
- Não foram encontradas permissões de localização, câmera, microfone, contatos, notificações ou leitura de telefone.

## Arquivos que serão alterados

- `index.html`, mantendo a URL antiga com a política corrigida.
- `css/style.css`, ampliando o sistema visual das páginas jurídicas.
- `robots.txt` e `sitemap.xml`.
- `paginas/index.html`, transformado em página de compatibilidade com conteúdo acessível sem JavaScript.

## Arquivos que serão criados

- Páginas públicas em `legal/` e `apps/papum/`.
- Arquivos internos em `.github/legal-kit/`.
- Validador estático em `scripts/validate-legal.mjs` e comandos npm em `package.json`.

## Arquivos preservados

- `CNAME`.
- `app-ads.txt` e seu publisher ID.
- `ads.txt` e seu publisher ID.
- `404.html`, `imagens/`, `js/script.js` e o código do aplicativo.
- Configurações DNS, Cloudflare e GitHub Pages, que não estão presentes na cópia local.

## Pendências obrigatórias

- Confirmar no Play Console a URL de política cadastrada, público-alvo, classificação etária e declarações atuais de Segurança dos dados.
- Confirmar a disponibilidade do app no EEE, Reino Unido e Suíça e implementar/revisar CMP certificada quando aplicável.
- Testar a caixa `suporte@papumchat.com` e confirmar que continuará sendo o contato oficial.
- Auditar o AAB efetivamente publicado e sua árvore de dependências, pois o diretório de código não possui commit de referência.
- Confirmar no Play Console os produtos, ciclos, preços, renovação e política de reembolso das compras e assinaturas.
