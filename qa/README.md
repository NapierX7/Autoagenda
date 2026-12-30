# AutoAgenda — estudo de QA e homologação

Este é um portfólio de prática supervisionada, não uma certificação de qualidade da aplicação. O material foi elaborado com apoio de IA e deve ser revisado e defendido pelo autor.

**Base de código analisada:** 18ad3125dd104c6f6d0aa2c40ebfc975f889b6e3 (main).  
**Escopo:** testes estáticos de arquivos selecionados, testes unitários de funções puras e planejamento de testes manuais em homologação.  
**Resultado:** 16/16 testes unitários aprovados; 1 comportamento adicional reproduzido que requer correção/validação de requisito. Nenhum teste E2E ou teste de banco foi executado.

| Documento | Objetivo |
|---|---|
| [Plano de testes](plano-de-testes.md) | Escopo, critérios e riscos |
| [Casos e rastreabilidade](casos-de-teste.md) | 16 cenários manuais planejados |
| [Execução](relatorio-execucao.md) | Evidência real dos testes unitários |
| [Defeito](BUG-001.md) | Reprodução de formatação de telefone fixo |
| [Modelo de parecer](parecer-homologacao.md) | Decisão fundamentada sobre a versão |
| [Checklist de avaliação de software](avaliacao-software.md) | Roteiro de análise técnica e governança |
| [Testes unitários](unit.test.mjs) | Suíte executável com Node.js |

## Como rodar

Na raiz do repositório Autoagenda, depois de copiar a pasta qa:

```bash
node --test qa/unit.test.mjs
```

Não há dependência externa, chamada de rede, escrita de dados ou necessidade de credenciais nessa suíte.
