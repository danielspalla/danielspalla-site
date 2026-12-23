# Toybellion – Zombie Defense · Android

Revisão técnica em 23 de dezembro de 2026. Daniel Spalla Magalhães é o responsável pelo produto. O e-mail público específico foi confirmado pelo titular e é configurado em `products.json`. A política v1.1 descreve o teste fechado. A revisão técnica não certifica conformidade jurídica nem aprovação da loja.

## Escopo e evidências

- AAB ARM64 1.0.0 (1), pacote `br.com.spallagames.toybellion`, teste fechado no Brasil. SHA-256 `cea2e3479f7c02c2dec547b3df4f15be694d7c5e8217ecad808ad1eab1c36a72`. Manifesto extraído do AAB com bundletool.
- Fontes conferidas no projeto do jogo incluem `HeadquartersPresentation.cs`, `TrackAdsView.cs`, `ToybellionAds.cs`, `ToybellionAdsManifest.cs`, pacotes e configurações de serviços do Unity. A consulta adicional à UMP antes de cada carga e exibição está no código da próxima versão. Os 26 cenários simulados foram executados contra esse código, sem captura de tráfego em aparelho.
- Unity Analytics e relatórios de falhas do Unity desabilitados na configuração examinada. Sem login, chat, compra, servidor de jogador, reconhecimento de imagem, microfone, contatos ou localização precisa no fluxo do jogo.
- `PlayerPrefs` no aparelho mantém progresso, inventário, melhorias, recursos, recibos de prêmio, identificadores de partida e limites por dia UTC. Pode preservar cópia local para recuperação. Os registros permanecem até substituição ou exclusão. Limpar o armazenamento do aplicativo apaga o progresso. O backup do sistema é independente.
- Público misto. Na Pista, a idade digitada é descartada após a decisão local da sessão. Menores de 18 e quem pula a pergunta não iniciam UMP nem pedidos de anúncio pelo jogo. Para adultos, o Google consulta preferências via UMP. O pedido de anúncio requer atualização bem-sucedida e autorização de solicitação pela UMP.
- Mensagem europeia publicada no AdMob para o Toybellion no EEE, Reino Unido e Suíça. A primeira tela permite consentir, recusar, fechar sem consentir ou gerenciar opções. A UMP pode permitir anúncios limitados após a recusa. A revisão das opções no jogo depende do estado informado pela UMP.
- Google Mobile Ads Unity 11.8.0, Android 25.6.0, UMP 4.0.0. Pré-carregamento de anúncios premiados de demonstração para melhorias ou fragmentos. Permissões de ID de publicidade e ACCESS_ADSERVICES removidas, medição adiada, classificação G, personalização do editor e ID próprio do editor desabilitados. A rede do Google pode tratar IP, interações, identificadores disponíveis e diagnósticos. Não presumir que modo de teste significa ausência de tráfego.
- Site estático por GitHub Pages e Cloudflare, fontes e imagens locais. Solicitações de suporte e privacidade pelo Gmail. Dados técnicos de acesso e comunicação tratados por esses fornecedores conforme suas políticas. Os pedidos devem ser atendidos considerando representação de menores, exclusão local, retenção mínima e eventual guarda legal.

## Antes do lançamento

Revalidar pacote, fornecedores, permissões combinadas, consentimento regional, acesso à política no app, segurança dos dados, países, contato, público da loja e classificação. Testar em aparelho sessões protegidas e adultas, inclusive recusa, alteração de escolhas e indisponibilidade de rede. Atualizar a política antes de ativar anúncios comerciais, compras ou contas.

- [Divulgação do Google Mobile Ads](https://developers.google.com/admob/android/privacy/play-data-disclosure)
- [COPPA e público misto](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- [RGPD da União Europeia](https://eur-lex.europa.eu/eli/reg/2016/679/oj/por)
- [Consentimento europeu no Unity](https://developers.google.com/admob/unity/privacy/gdpr)
- [Anúncios limitados](https://support.google.com/admob/answer/10105530?hl=pt-BR)
- [Google Play e famílias](https://support.google.com/googleplay/android-developer/answer/9893335?hl=pt-BR)
- [Dados do usuário no Google Play](https://support.google.com/googleplay/android-developer/answer/10144311?hl=pt-BR)
- [ANPD e o melhor interesse de crianças e adolescentes](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes)
- [Registro de IP no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
