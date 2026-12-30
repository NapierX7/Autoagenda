# Checklist de avaliação técnica e homologação de software

Exercício de análise preliminar corporativa. Não representa processo oficial de instituição, auditoria legal ou certificação.

| Dimensão | Evidência a coletar | Situação |
|---|---|---|
| Finalidade | Solicitante, problema, usuários e justificativa | Pendente de validação |
| Compatibilidade | Navegadores, versões Node/React, SO, serviços externos | Stack identificada; testes pendentes |
| Licenciamento | Inventário de dependências diretas/transitivas, versões, licença e restrições verificadas | Pendente |
| Segurança | Classificação dos dados, autenticação, autorização, RLS, gestão de segredos e logs | Pendente de avaliação autorizada |
| Privacidade | Minimização, retenção, responsáveis, dados de teste sintéticos | Pendente |
| Operação | Deploy, rollback, backup, monitoramento, suporte | Pendente |
| Qualidade | Casos de teste, resultados e defeitos | Unitários 16/16; integração pendente |
| Manutenção | Proprietário, atualização, dependências e revisão periódica | Pendente |

## Automação futura
Criar um script que receba package-lock.json, extraia nomes/versões e organize uma tabela de inventário. Consultar fontes oficiais de licença e registrar casos inconclusivos para decisão humana. Não declarar conformidade com base somente em metadados de pacotes.
