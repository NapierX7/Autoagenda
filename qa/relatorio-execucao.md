# Relatório de execução — testes unitários

**Referência:** 18ad3125dd104c6f6d0aa2c40ebfc975f889b6e3.  
**Ambiente:** cópia local dos dois módulos originais, Node.js v24.24.0, sem dependências externas.  
**Execução:** `node --test qa/unit.test.mjs`.  
**Preparado e executado com assistência de IA.**

| Métrica | Valor |
|---|---:|
| Testes unitários executados | 16 |
| Aprovados | 16 |
| Falhas na suíte | 0 |
| Cenários manuais planejados, não executados | 16 |
| Observação adicional reproduzida fora da suíte | 1 |

```text
✔ CT-U01: slot vazio fica disponível (2.838563ms)
✔ CT-U02: agendamento confirmado ocupa o slot (0.145687ms)
✔ CT-U03: cancelamento solicitado permanece pendente (0.116903ms)
✔ CT-U04: cancelamento concluído libera o slot (0.150037ms)
✔ CT-U05: agendamento concluído fica finalizado (0.128913ms)
✔ CT-U06: indica separadamente a aprovação do administrador e avaliador (0.747702ms)
✔ CT-U07: horário passado expira (2.855845ms)
✔ CT-U08: horário igual ao relógio não é passado (0.138992ms)
✔ CT-U09: horário futuro não expira (0.122102ms)
✔ CT-U10: normaliza placa em letras maiúsculas (2.455819ms)
✔ CT-U11: aceita formato de placa antigo e Mercosul (0.228755ms)
✔ CT-U12: rejeita placa vazia ou incompleta (0.066761ms)
✔ CT-U13: rejeita composição alfanumérica inválida (0.061152ms)
✔ CT-U14: normaliza e formata telefone móvel (0.107554ms)
✔ CT-U15: formata CPF sintético sem validar dígitos verificadores (0.087533ms)
✔ CT-U16: formata CEP sintético (0.056477ms)
ℹ tests 16
ℹ suites 0
ℹ pass 16
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 332.186298
```

A observação BUG-001 foi reproduzida separadamente. Os testes aprovados cobrem funções de status, fronteira de horários e formatação; não validam integração com Supabase, UI, segurança, concorrência ou disponibilidade real. A decisão de homologação permanece pendente.
