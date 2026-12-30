# Casos de teste manuais e matriz de rastreabilidade

Todos os cenários abaixo estão **Não executados**. Requisitos são propostas derivadas dos arquivos de código e precisam ser validados com o negócio. Use somente ambiente de homologação e massa sintética.

| ID / requisito | Prioridade | Pré-condição | Passos | Resultado esperado |
|---|---|---|---|---|
| CT-M01 / RF01 Autenticação | P0 | Conta ativa | Abrir login, informar credenciais válidas | Sessão iniciada e rota padrão conforme papel |
| CT-M02 / RF01 Autenticação | P0 | Sem sessão | Abrir /agenda diretamente | Redireciona para login, sem dados pessoais |
| CT-M03 / RF02 Autorização | P0 | Vendedor autenticado | Abrir /usuarios | Acesso negado/redirecionamento; operação administrativa também negada no backend |
| CT-M04 / RF02 Isolamento | P0 | Empresas A e B, contas separadas | Consultar agenda pela conta A e verificar resultados | Somente registros autorizados da A; acesso à B negado |
| CT-M05 / RF03 Agendamento | P0 | Slot futuro livre | Cadastrar dados sintéticos válidos e salvar | Um agendamento criado, slot ocupado |
| CT-M06 / RF03 Concorrência | P0 | Dois usuários da mesma empresa | Tentar reservar o mesmo slot futuramente com duas sessões | Apenas uma reserva normal; outra recebe conflito sem duplicação |
| CT-M07 / RF04 Hora | P1 | Relógio fixado | Tentar reservar slot anterior, igual e posterior ao horário atual | Passado não permitido; limites confirmados com negócio |
| CT-M08 / RF05 Validação | P1 | Formulário aberto | Informar placa inválida e deixar obrigatório vazio | Erro claro; nenhuma gravação inválida |
| CT-M09 / RF06 Cancelamento | P1 | Reserva ativa de vendedor | Solicitar cancelamento com motivo | Status pendente segundo regra vigente; slot não liberado indevidamente |
| CT-M10 / RF06 Cancelamento | P1 | Solicitação pendente | Aprovar usando papéis autorizados conforme regra vigente | Cancelamento final só após aceite exigido; slot libera e histórico preservado |
| CT-M11 / RF07 Finalização | P1 | Reserva ativa | Finalizar usando papel autorizado com dados exigidos | Status finalizado e histórico consistente |
| CT-M12 / RF08 Reagendar | P1 | Reserva e slot futuro livre | Alterar data/hora e confirmar | Novo slot ocupado, antigo liberado e histórico de mudança preservado |
| CT-M13 / RF08 Reagendar | P1 | Slot destino ocupado | Tentar mover reserva para ocupação existente | Conflito, estado original intacto |
| CT-M14 / RF09 CEP | P2 | Formulário aberto | Simular CEP inexistente ou serviço indisponível | Mensagem apropriada; usuário mantém edição manual |
| CT-M15 / RF10 Navegação | P2 | Login válido | Atualizar /agenda e /historico com papéis permitidos | Rotas funcionam sem 404 de SPA |
| CT-M16 / RF11 Dados | P2 | Formulário aberto | Informar telefone de 10 e 11 dígitos | Formatação conforme número fixo/móvel; validar máscara com negócio |

## Registro de execução
Por execução, registrar ID, versão, ambiente, data, responsável, resultado obtido, status (Aprovado/Reprovado/Bloqueado/Não executado), evidência anonimizada e ID do defeito. Se o requisito de cancelamento divergir entre patches, esclarecer a regra antes de marcar aprovado.
