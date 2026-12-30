# AutoAgenda

Plataforma web de agendamento para operações de vistoria automotiva, criada a partir de uma necessidade observada no trabalho. O projeto foi desenvolvido com apoio de IA e validação com usuários reais, conforme histórico do autor.

[Aplicação](https://autoagendagwm.netlify.app/) · [Código](https://github.com/NapierX7/Autoagenda)

## Funcionalidades identificadas no código

- Autenticação e rotas protegidas para administradores, avaliadores e vendedores.
- Agenda semanal, cadastro e gestão de agendamentos.
- Reagendamento, finalização, histórico e solicitação de cancelamento.
- Configuração de dias e horários por empresa.
- Formatação de informações de veículos, CEP e telefone.
- Fluxos de dados no Supabase, incluindo funções Edge.

## Stack

React 19, JavaScript, Vite, React Router, date-fns, Supabase/PostgreSQL e Netlify.

## Executar localmente

```bash
npm ci
npm run dev
```

O projeto pode apresentar dados de demonstração quando não há configuração do Supabase. Para validar fluxos autenticados, configure um projeto de testes próprio com as variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY. Não utilize dados reais de clientes, tokens administrativos ou ambiente de produção nos testes. Não aplique os patches históricos indiscriminadamente: revise a ordem e a versão do schema.

```bash
npm run build
node --test qa/unit.test.mjs
```

## Qualidade e homologação

O diretório [qa](qa/README.md) é um estudo de QA: critérios, requisitos, casos de teste, evidências e riscos. Os testes unitários foram executados separadamente com os módulos originais do commit de referência. Testes ponta a ponta, autorização efetiva no banco e homologação ainda precisam ser executados em ambiente isolado.

## Estrutura

- src/pages: páginas da aplicação
- src/components: componentes e fluxos da interface
- src/services: serviços e integração com Supabase
- src/utils: funções de agenda, formatação e status
- supabase: schema, patches históricos e funções

## Autor

Victor Hugo Valim Napier — estudante de Engenharia de Software (UCB) e fundador da NDev Studio.
