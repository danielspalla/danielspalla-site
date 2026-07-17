# Modelo de inventário de dados por produto

Copie a tabela para um arquivo identificado pelo produto e preencha com evidência do código e do artefato publicado.

| Campo | Valor |
|---|---|
| Produto | |
| Versão | |
| Commit auditado | |
| Plataforma | |
| Dado | |
| Categoria | |
| Fonte | |
| Coletado diretamente ou por terceiro | |
| Obrigatório ou opcional | |
| Finalidade | |
| Base legal | |
| Local de armazenamento | |
| País ou região | |
| Fornecedor | |
| Criptografia em trânsito | |
| Criptografia em repouso | |
| Retenção | |
| Exclusão | |
| Compartilhamento | |
| Usuário pode recusar? | |
| Permissão do sistema | |
| Correspondência no Google Play Data Safety | |
| Correspondência na Apple App Privacy | |
| Trecho da política | |
| Responsável pela validação | |
| Data da revisão | |

## Linhas iniciais do PAPUM auditado

| Dado/atividade | Origem | Destino/armazenamento | Finalidade | Situação |
|---|---|---|---|---|
| Número e mensagem opcionais | Usuário | Tratamento local; WhatsApp após ação do usuário | Abrir conversa | Não encontrado envio ao desenvolvedor |
| Imagem/arquivo selecionado | Usuário | Aplicativo escolhido via intent | Compartilhamento solicitado | Não encontrado upload próprio |
| Créditos e benefício de assinatura | Aplicativo/Google Play | `SharedPreferences` local | Controlar uso e benefício | Confirmado no código |
| Dados técnicos de anúncios | Google Mobile Ads SDK | Google e fornecedores autorizados | Anúncios, medição, segurança | Confirmado; categorias conforme documentação do SDK |
| Dados de compra/assinatura | Google Play Billing | Google Play; estado funcional local | Cobrança e restauração | Confirmado no código |
