import test from 'node:test';
import assert from 'node:assert/strict';
import { getAppointmentWorkflowStatus, getBoardSlotStatus, isCancellationPending, isExpiredAvailableSlot, getCancellationApprovalState, getAppointmentStatusFilterValue } from '../src/utils/appointmentStatus.js';
import { normalizePlate, isValidBrazilianPlate, normalizePhone, formatPhone, formatCpf, formatZipCode } from '../src/utils/formatters.js';

test('CT-U01: slot vazio fica disponível', () => {
  assert.equal(getAppointmentWorkflowStatus(null), 'available');
  assert.equal(getBoardSlotStatus(null), 'available');
});
test('CT-U02: agendamento confirmado ocupa o slot', () => {
  assert.equal(getBoardSlotStatus({status: 'scheduled'}), 'occupied');
});
test('CT-U03: cancelamento solicitado permanece pendente', () => {
  const a = {status: 'scheduled', cancellationRequestedAt: '2026-01-01T12:00:00Z'};
  assert.equal(isCancellationPending(a), true);
  assert.equal(getBoardSlotStatus(a), 'pending');
  assert.equal(getAppointmentStatusFilterValue(a), 'pending');
});
test('CT-U04: cancelamento concluído libera o slot', () => {
  const a = {status: 'cancelled'};
  assert.equal(getAppointmentWorkflowStatus(a), 'cancelled');
  assert.equal(getBoardSlotStatus(a), 'available');
  assert.equal(isCancellationPending(a), false);
});
test('CT-U05: agendamento concluído fica finalizado', () => {
  assert.equal(getBoardSlotStatus({status: 'completed'}), 'finalized');
});
test('CT-U06: indica separadamente a aprovação do administrador e avaliador', () => {
  const a = {status: 'scheduled', cancellationRequestedAt: '2026-01-01T12:00:00Z', cancellationAdminApprovedAt: '2026-01-01T13:00:00Z'};
  assert.deepEqual(getCancellationApprovalState(a), {requested: true, adminApproved: true, evaluatorApproved: false});
});
test('CT-U07: horário passado expira', () => {
  assert.equal(isExpiredAvailableSlot('2026-01-05', '09:00', new Date(2026, 0, 5, 9, 1)), true);
});
test('CT-U08: horário igual ao relógio não é passado', () => {
  assert.equal(isExpiredAvailableSlot('2026-01-05', '09:00', new Date(2026, 0, 5, 9, 0)), false);
});
test('CT-U09: horário futuro não expira', () => {
  assert.equal(isExpiredAvailableSlot('2026-01-05', '09:00', new Date(2026, 0, 5, 8, 59)), false);
});
test('CT-U10: normaliza placa em letras maiúsculas', () => {
  assert.equal(normalizePlate('abc-1d23'), 'ABC1D23');
});
test('CT-U11: aceita formato de placa antigo e Mercosul', () => {
  assert.equal(isValidBrazilianPlate('ABC-1234'), true);
  assert.equal(isValidBrazilianPlate('ABC1D23'), true);
});
test('CT-U12: rejeita placa vazia ou incompleta', () => {
  assert.equal(isValidBrazilianPlate(''), false);
  assert.equal(isValidBrazilianPlate('ABC12'), false);
});
test('CT-U13: rejeita composição alfanumérica inválida', () => {
  assert.equal(isValidBrazilianPlate('123ABCD'), false);
});
test('CT-U14: normaliza e formata telefone móvel', () => {
  assert.equal(normalizePhone('(61) 99999-0000'), '61999990000');
  assert.equal(formatPhone('61999990000'), '(61) 99999-0000');
});
test('CT-U15: formata CPF sintético sem validar dígitos verificadores', () => {
  assert.equal(formatCpf('00000000000'), '000.000.000-00');
});
test('CT-U16: formata CEP sintético', () => {
  assert.equal(formatZipCode('00000000'), '00000-000');
});
