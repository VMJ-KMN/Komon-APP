// Datos de la app de residentes, alineados con la plataforma de administración (Edificio Los Aromos, Ñuñoa).
// Residente: Camila Rojas, Depto 304 (propietaria). Administradora: Claudia Vergara.
// Los vencimientos, comunicados, mantenciones, conserjes y gastos salen de los datos de administración.
export const CONSERJES = {
  'Héctor Muñoz': { turno: 'Tarde', rango: '14:00–22:00' },
  'Rosa Pizarro': { turno: 'Noche', rango: '22:00–06:00' },
  'Luis Araya': { turno: 'Día', rango: '06:00–14:00' },
}
export const initial = () => ({
  onboarded: false,
  read: [],
  evals: [],
  sw: { avisos: true, pases: true, paq: true, fin: true, face: false },
  passes: [
    { id: 'p1', name: 'Técnico de gas', kind: 'Técnico', when: '11:00 - 18:00', pin: '5286', rut: '12.345.678-9', created: 'Hoy, 10:40', valid: 'Hoy, 18:00', status: 'vigente', sentAt: 'Hoy, 10:42', inAt: 'Hoy, 11:05', inBy: 'Luis Araya' },
    { id: 'p2', name: 'Pedro Rojas', kind: 'Visita', when: '18:30 - 23:59', pin: '7743', rut: '5.323.567-3', created: 'Hoy, 18:30', valid: 'Hoy, 23:59', status: 'vigente', park: 'V-01', plate: 'KLMN45', sentAt: 'Hoy, 18:32' },
    { id: 'h1', name: 'Técnico de gas', kind: 'Técnico', when: '15:00 - 18:00', pin: '4410', rut: '12.345.678-9', created: '12 nov, 14:20', valid: '12 nov, 18:00', status: 'usado', sentAt: '12 nov, 14:22', inAt: '12 nov, 15:05', outAt: '12 nov, 16:40', inBy: 'Héctor Muñoz' },
    { id: 'h2', name: 'Pedro Rojas', kind: 'Visita', when: '11:02 - 23:59', pin: '6620', rut: '5.323.567-3', created: '10 nov, 11:02', valid: '10 nov, 23:59', status: 'revocado', sentAt: '10 nov, 11:03', revokedOn: '10 nov, 11:40' },
    { id: 'h3', name: 'Técnico Internet', kind: 'Proveedor', when: '20:10', pin: '9031', rut: '—', created: '8 nov, 20:05', valid: '8 nov, 21:00', status: 'usado', sentAt: '8 nov, 20:06', inAt: '8 nov, 20:10', outAt: '8 nov, 20:55', inBy: 'Héctor Muñoz' },
    { id: 'h4', name: 'Marta Soto', kind: 'Visita', when: '4 nov · 10:00 - 22:00', pin: '1275', rut: '—', created: '1 nov, 10:00', valid: '4 nov, 22:00', status: 'expirado', sentAt: '1 nov, 10:05' },
  ],
  pkgs: [
    { id: 'k3', from: 'Pedidos Ya', kind: 'Delivery', info: 'Comida · Pago contra entrega', status: 'pago', amount: '$12.990', wait: 3, by: 'Repartidor en la entrada' },
    { id: 'k1', from: 'Mercado Libre', kind: 'Paquete', info: 'Caja mediana · 1,8 kg', locker: 'A-12', size: 'Mediano', until: '30 nov, 18:00', pin: '8421', status: 'locker', by: 'Héctor Muñoz', at: 'ayer, 18:40' },
    { id: 'k2', from: 'Correos de Chile', kind: 'Documento', info: 'Sobre · Carta certificada', locker: 'Conserjería', until: '1 dic, 18:00', pin: '3951', status: 'locker', by: 'Héctor Muñoz', at: 'el 19 nov, 16:05' },
    { id: 'k0', from: 'Falabella', kind: 'Compra', info: 'Bolsa · 0,6 kg', locker: 'A-07', size: 'Pequeño', until: '20 nov, 18:00', out: '18 nov, 19:40', pin: '3373', status: 'retirado', by: 'Luis Araya' },
  ],
  // Cobro de noviembre: la parte de la unidad (1 de 48, derechos iguales) del gasto del edificio:
  // ordinario $2.680.000 y extraordinario $440.000 (reparación del portón, acuerdo AC-2026-07)
  bills: [
    { k: 'Gasto común ordinario', s: 'Noviembre 2026', l: 'Prorrateo 2,08% del gasto del edificio', v: 55830, i: 'building', g: 0 },
    { k: 'Fondo de reserva', s: '10% del gasto común', l: '10% del gasto común', v: 5580, i: 'shield', g: 0 },
    { k: 'Gasto extraordinario', s: 'Reparación del portón', l: 'Aprobado por el comité (AC-2026-07)', v: 9170, i: 'building', g: 0 },
    { k: 'Agua', s: '12 m³ consumidos', l: 'Lectura 1.284 → 1.296 m³', v: 21350, i: 'drop', g: 1 },
    { k: 'Gas', s: '6 m³ consumidos', l: 'Lectura 540 → 546 m³', v: 13200, i: 'flame', g: 1 },
  ],
  paid: [
    { id: 'c1', concept: 'Octubre 2026', v: 100150, date: '8 nov 2026, 10:42', short: '8 nov', method: 'Tarjeta ····4821', m: 'Tarjeta', ref: 'KMN-001377' },
    { id: 'c2', concept: 'Septiembre 2026', v: 92740, date: '7 oct 2026, 09:15', short: '7 oct', method: 'Transferencia', m: 'Transferencia', ref: 'KMN-001209' },
    { id: 'c3', concept: 'Agosto 2026', v: 93310, date: '9 sep 2026, 18:30', short: '9 sep', method: 'Tarjeta ····4821', m: 'Tarjeta', ref: 'KMN-001051' },
    { id: 'c4', concept: 'Julio 2026', v: 101150, date: '12 ago 2026, 12:05', short: '12 ago', method: 'Tarjeta ····4821', m: 'Con mora', ref: 'KMN-000932', mora: true },
    { id: 'c5', concept: 'Junio 2026', v: 103090, date: '6 jul 2026, 09:50', short: '6 jul', method: 'Tarjeta ····4821', m: 'Tarjeta', ref: 'KMN-000811' },
    { id: 'c6', concept: 'Mayo 2026', v: 92570, date: '8 jun 2026, 10:10', short: '8 jun', method: 'Tarjeta ····4821', m: 'Tarjeta', ref: 'KMN-000703' },
  ],
  reservas: [{ id: 'r0', space: 'Quincho', date: new Date(2026, 10, 21).toISOString(), block: 'Almuerzo', from: '13:00', to: '17:00', ref: 'RSV-0412' }],
  // Solicitudes con los tipos y estados de administración. ALT-031 es la alerta a la que Camila sumó su reporte
  reqs: [
    { id: 's1', cat: 'Falla en áreas comunes', title: 'Filtración en estacionamiento', desc: 'Cae agua sobre mi estacionamiento.', status: 1, created: '8 nov', ref: 'ALT-031', log: ['8 nov, 09:10', '21 nov · Administración: técnico el martes 24 a las 10:00'] },
    { id: 's2', cat: 'Problema en mi unidad', title: 'Filtración en baño', desc: 'Gotera en el cielo del baño principal desde ayer.', status: 0, created: '14 nov', ref: 'SOL-0142', log: ['14 nov, 08:30'] },
    { id: 's3', cat: 'Convivencia', title: 'Ruido en horario nocturno', desc: 'Música alta pasadas las 00:00 en el piso superior.', status: 2, created: '3 nov', ref: 'SOL-0135', log: ['3 nov, 00:40', '3 nov, 09:00 · Administración', '4 nov, 12:15'] },
  ],
  // Comunicados de administración (COM-014, COM-013 y COM-012) y mantenciones del calendario
  notices: [
    { id: 'n1', kind: 'urg', eyebrow: 'URGENTE', date: '18 de noviembre', t: 'Corte de agua el martes', cuando: 'Martes 24 · 09:00 a 13:00', s: 'El martes 24 de noviembre habrá corte de agua entre las 09:00 y las 13:00 por trabajos de la empresa sanitaria. Se recomienda almacenar agua.' },
    { id: 'n2', kind: 'com', eyebrow: 'Comunicado', date: '10 de noviembre', t: 'Horario de mudanzas y obras', s: 'Las mudanzas y obras menores se permiten de lunes a viernes de 09:00 a 18:00 y los sábados hasta las 14:00.' },
    { id: 'n3', kind: 'com', eyebrow: 'Comunicado', date: '27 de octubre', t: 'Mantención de ascensores', s: 'La mantención mensual se realizará el jueves 29 de octubre. Uno de los ascensores estará detenido durante 2 horas.' },
    { id: 'n4', kind: 'man', t: 'Revisión de extintores', badge: 'Programada', date: 'jueves, 26 de noviembre', time: '15:00', s: 'Seguridad Total SpA · Mantención preventiva.' },
    { id: 'n5', kind: 'man', t: 'Mantención del ascensor', badge: 'Programada', date: 'lunes, 30 de noviembre', time: '10:30', s: 'Ascensores Andes Ltda. · Mantención preventiva.' },
    { id: 'n6', kind: 'man', t: 'Revisión de la red de incendio', badge: 'Finalizada', date: 'miércoles, 18 de noviembre', time: '09:30', s: 'Seguridad Total SpA · Resultado: conforme.' },
    { id: 'n7', kind: 'man', t: 'Mantención de la bomba de agua', badge: 'Finalizada', date: 'miércoles, 11 de noviembre', time: '11:00', s: 'Hidrosur · Resultado: con observaciones.' },
  ],
  // Encuestas y consultas de administración (Comunidad → Consultas). Camila aún no responde las abiertas.
  // CNS-004 es nueva: falta que administración la agregue para que coincida.
  consultas: [
    { id: 'CNS-003', tipo: 'vinculante', t: 'Cambiar a luminarias LED en las áreas comunes con cargo al fondo de reserva', cierra: '7 dic', creada: '17 nov', reunion: 'Jueves 26 nov · 19:30', archivo: 'cotizacion_luminarias_led.pdf', votaron: 13, habiles: 28, quorum: 10, voto: null },
    { id: 'CNS-002', tipo: 'opinion', t: '¿Qué obra priorizar con el fondo de reserva?', cierra: '30 nov', creada: '16 nov', opciones: ['Pintar la fachada', 'Renovar la sala multiuso', 'Cambiar los citófonos'], votos: [11, 4, 8], total: 48, voto: null },
    { id: 'CNS-004', tipo: 'satisfaccion', t: 'Satisfacción con la conserjería', servicio: 'Conserjería', cierra: '4 dic', creada: '20 nov', respuestas: 12, promedio: 4.3, voto: null },
    { id: 'CNS-001', tipo: 'satisfaccion', t: 'Satisfacción con el aseo', servicio: 'Aseo', cierra: '13 nov', cerrada: true, respuestas: 21, promedio: 3.8, comentarios: ['Los pasillos están mucho mejor.', 'La sala de basura se limpia poco el fin de semana.', 'El piso 3 queda con olor.'] },
  ],
})
// El quincho se usa de 10:00 a 22:00 (acuerdo AC-2026-05)
export const BLOCKS = [['Mañana', '10:00', '13:00'], ['Almuerzo', '13:00', '17:00'], ['Noche', '18:00', '22:00']]
export const STEPS = ['Recibida', 'En gestión', 'Resuelta']
export const SHORT = { 'Falla en áreas comunes': 'Áreas comunes', 'Problema en mi unidad': 'Mi unidad', 'Convivencia': 'Convivencia', 'Trámite o documento': 'Trámite', 'Consulta o sugerencia': 'Consulta', 'Reclamo': 'Reclamo' }
