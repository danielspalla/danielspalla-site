# Legal Kit — Daniel Spalla

Este diretório mantém a base técnica para criar e revisar documentos jurídicos públicos sem reutilizar declarações incompatíveis entre produtos.

## Fluxo obrigatório

1. Auditar o código e registrar commit, versão, SDKs, permissões, chamadas de rede, armazenamento e terceiros.
2. Atualizar `products.json`, `third-parties.json` e o inventário do produto.
3. Revisar os textos gerados e as declarações das lojas.
4. Executar `npm run legal:build` e `npm run legal:check`.
5. Revisar manualmente links, responsividade, contato, classificação etária e consentimento.
6. Publicar somente quando não houver pendência obrigatória.
7. Registrar a alteração em `CHANGELOG-LEGAL.md`.

No Windows com política restritiva do PowerShell, use `npm.cmd run legal:build` e `npm.cmd run legal:check`.

## Fontes de verdade

- `products.json`: recursos e URLs por produto.
- `third-parties.json`: fornecedores integrados.
- `INVENTARIO-DE-DADOS-MODELO.md`: modelo detalhado para cada auditoria.
- `AUDITORIA-INICIAL.md`: evidências e limitações da implantação de 17 de julho de 2026.
- Código-fonte e artefato efetivamente publicado: prevalecem sobre qualquer template.

## Bloqueios

- Não publicar com contato, data, produto ou SDK sem confirmação.
- Não afirmar “nenhum dado coletado” quando anúncios ou outro SDK transmitem dados.
- Não gerar automaticamente documentos para dados de saúde, biometria ou finanças sensíveis.
- Não usar texto jurídico como substituto de consentimento, permissão ou controle real.
- Não alterar `CNAME`, `app-ads.txt` ou `ads.txt` sem aprovação explícita.
- Não afirmar revisão por advogado sem revisão real.

## Revisão periódica

Revisar a cada 90 dias, antes de lançamentos, após mudanças de SDK, permissões, login, pagamento, analytics, publicidade, países, público-alvo ou incidente de segurança.
