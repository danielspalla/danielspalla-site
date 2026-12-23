# Pequenos Mundos — Android

Revisão do código do projeto CubePuzzle em 23/12/2026. Pacote `br.com.spallagames.pequenosmundos`. Candidato 0.2.3 (8), teste fechado no Brasil. Escopo da revisão limitado ao código e à configuração local, sem inspeção de tráfego de produção.

|Área|Base da revisão|Tratamento observado|
|---|---|---|
|Campanha|CampaignProgress e PuzzleSession|Progresso, estrelas, escolhas, itens e preferências locais|
|Conta|PlayerOnlineServices e PlayerOnlineServices.Profile|Credencial do Play Games, identificador Unity, sessão e nome de jogador. O nome é público no ranking|
|Classificação|Unity Authentication, Cloud Code, Cloud Save e Leaderboards|Identificador, jogadas, validação e recordes associados|
|Sincronização|GoogleProgressSync|Cópia opcional do progresso com Google Play Saved Games|
|Publicidade|RewardedGhostAds e manifest Android|Anúncio recompensado do AdMob, UMP, acesso à rede e permissões de publicidade. O APK de desenvolvimento usa unidades de teste. O build de loja seleciona unidades reais|
|Loja|WorldPurchaseService, Unity IAP, Billing|Produtos e recibos, quando as compras estiverem habilitadas. Simulação Windows separada|
|Atendimento|Solicitação por e-mail|Endereço e pedido de suporte ou de exclusão. Verificar titularidade antes de tratar dados da conta|

Antes do envio ao Google, conferir público-alvo, proteção infantil, SDKs e formulário de Segurança dos dados. Validar o fluxo de exclusão no jogo e nos serviços online. A página de solicitação externa não substitui o acesso dentro do app.

Documentação consultada em [Google Mobile Ads](https://developers.google.com/admob/android/privacy/play-data-disclosure) e [exclusão de contas no Play](https://support.google.com/googleplay/android-developer/answer/13327111?hl=pt-BR).
