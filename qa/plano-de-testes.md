# Plano de testes — AutoAgenda

## Objetivo
Verificar a confiabilidade do agendamento e dos fluxos de acesso, sobretudo a prevenção de conflitos, o isolamento entre empresas e a consistência de status.

## Escopo
Teste unitário de utilitários; smoke; testes funcionais manuais; integração com Supabase e CEP em projeto isolado; testes de autorização com usuários sintéticos; regressão de cancelamento/finalização/reagendamento.

## Fora do escopo desta execução
Carga, pentest, teste de produção, licenciamento definitivo, validação de todos os patches SQL e da infraestrutura.

## Ambiente e dados
- Revisão estática da branch main no commit 18ad3125dd104c6f6d0aa2c40ebfc975f889b6e3.
- Node.js v24.24.0 para testes unitários.
- Homologação futura: build da mesma revisão, banco Supabase separado, empresas fictícias A e B, contas sintéticas admin, evaluator e seller, horários e dados de veículos fictícios.
- Fixar timezone e relógio nos cenários de fronteira; não realizar consultas nem cadastros em produção.

## Estratégia
1. Smoke: acesso, carregamento e navegação.
2. Caixa-preta: partição válida/inválida e valores limite (horário passado/igual/futuro, placa, campos).
3. Transição de estados: disponível → ocupado → pendente → cancelado ou finalizado; reprogramação.
4. Autorização: validar interface e backend/RLS separadamente; sem considerar redirecionamento suficiente.
5. Regressão: repetir fluxos críticos após correções.

## Matriz de risco

| Risco | Impacto | Prioridade | Mitigação |
|---|---|---|---|
| Dois usuários reservam o mesmo slot | Alto | P0 | Teste concorrente e confirmação de unicidade no banco |
| Exposição de dados entre empresas | Alto | P0 | Contas separadas, validação autorizada da API/RLS |
| Horário passado aceito | Alto | P1 | Fronteiras e timezone |
| Cancelamento/finalização inconsistente | Alto | P1 | Transições, permissões e histórico |
| Serviço externo indisponível | Médio | P2 | Simular erro e manter edição manual |
| Formatação de telefone | Médio | P2 | Dados de 10 e 11 dígitos, validação com negócio |

## Critérios
Entrada: build reproduzível, requisitos acordados, ambiente isolado, contas e massa disponíveis. Saída: todos os P0/P1 executados e aprovados; nenhum defeito crítico/alto aberto; evidências registradas; riscos restantes aceitos formalmente; responsável pela decisão identificado. Não executado não equivale a aprovado.

## Responsabilidades
Autor do estudo executa, coleta evidências e explica critérios. Responsável técnico revisa correções; responsável de negócio valida regras e decide aceite. Nenhum desses aceites foi emitido nesta rodada.
