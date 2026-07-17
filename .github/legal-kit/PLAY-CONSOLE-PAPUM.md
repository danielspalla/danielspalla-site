# Orientação interna — Play Console do PAPUM

Data da auditoria: 17 de julho de 2026
Package ID: `br.com.danielspalla.papumchat`
Status: revisar manualmente no Play Console antes do próximo envio

## Situação confirmada no código disponível

- Sem criação de conta ou login.
- Sem banco próprio de contas/perfis.
- Número, mensagem e anexos são tratados localmente e encaminhados a outro app por ação do usuário.
- Google Mobile Ads SDK / AdMob ativo para usuários sem benefício de remoção de anúncios.
- Compras avulsas e assinaturas pelo Google Play Billing.
- Dados funcionais locais em `SharedPreferences`.
- Permissões: internet, billing e leitura de armazenamento até API 32.

## Resposta geral de Segurança dos dados

O aplicativo coleta ou compartilha tipos abrangidos pelo formulário? **A tendência é SIM**, devido ao Google Mobile Ads SDK. A resposta final deve ser comparada com a versão do SDK e o AAB efetivamente publicado.

## Tipos indicados pela documentação do Google Mobile Ads SDK

1. **Localização aproximada**: IP processado pelo SDK; não é GPS. Revisar coleta, compartilhamento e finalidades de publicidade, analytics e prevenção de fraude/segurança.
2. **Atividade no app**: inicializações, toques, visualizações e interações com anúncios. Revisar publicidade, analytics e segurança.
3. **Informações e desempenho do app**: diagnóstico, tempo de inicialização, travamentos, interrupções e consumo. Revisar finalidades informadas pelo SDK vigente.
4. **Dispositivo ou outros IDs**: identificador de publicidade, App Set ID e identificadores aplicáveis. Revisar publicidade, analytics e segurança.

Não marcar todos como processamento exclusivamente temporário sem comprovação. Marcar como obrigatórios se o SDK iniciar sem escolha efetiva de recusa. A presença de anúncios limitados não significa ausência de coleta técnica.

## Itens adicionais descobertos no código

- **Compras/assinaturas**: revisar a orientação de divulgação do Google Play Billing e se “histórico de compras” ou outra categoria se aplica ao comportamento do AAB. Não declarar dados de cartão recebidos pelo desenvolvedor; o pagamento é processado pelo Google Play.
- **Número e mensagem**: revisar a exceção de transferência iniciada pelo usuário e processamento efêmero. O código monta ação do WhatsApp; não há servidor próprio identificado.
- **Fotos/arquivos**: revisar a transferência iniciada pelo usuário para outro aplicativo. Há seleção de conteúdo e permissão legada até API 32, sem upload próprio encontrado.
- **Firebase**: há arquivo de configuração e artefato de build, mas não foi confirmado SDK de runtime. Não declarar Analytics ou Crashlytics ativo sem inspecionar o AAB/dependências finais.

## Conta e exclusão

- O PAPUM não cria conta; a obrigação de exclusão de conta não se aplica ao estado auditado.
- Manter a página pública de exclusão de dados locais.
- Se login for adicionado, criar fluxo dentro do app e página web antes da publicação.

## Pendências de consentimento

- Confirmar distribuição no EEE, Reino Unido e Suíça.
- Não foi encontrada Google User Messaging Platform ou CMP certificada.
- Revisar “Privacidade e mensagens” no AdMob, anúncios personalizados/limitados, mediação e fornecedores.
- Confirmar que consentimento aplicável ocorre antes de solicitar anúncios e pode ser revisto.

Revisar este documento sempre que AdMob, Billing, mediação, Firebase, analytics, Crashlytics, login, notificações, permissões ou público-alvo forem alterados.
