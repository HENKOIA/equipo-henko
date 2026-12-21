// Demo del panel vivo con el trabajo real de Henko (landing y anuncios).
// Piezas: reels reales de Henko, fechas de calendario.json. Métricas: de ejemplo hasta tener las reales de Metricool.
window.PANEL_MEDIA = 'media/';
(function () {
  const T = (t, d, fin = {}) => ({ t, d, fin });
  const P = (id, titulo, estado, dueno, media, publicacion, etiquetas, nota) =>
    ({ id, titulo, cliente: 'Henko', estado, dueno, media, publicacion: publicacion || '', etiquetas: etiquetas || [], nota: nota || '', fecha: '' });
  window.PANEL_DEMO = {
    equipo: 'Henko', humano: 'Seba', leyenda: 'así trabaja nuestro equipo', hoy: '2026-12-17', autoAprobar: false, landing: true,
    piezas: [
      P('H-01', 'Espiar a la competencia', 'Guion listo', 'director', 'espiar', '2026-12-21 18:00', ['TOFU', 'Espía']),
      P('H-02', 'Cinco fugas', 'Borrador', 'publicador', 'fugas', '2026-12-19 18:00', ['MOFU'], '≥8'),
      P('H-03', 'Claude con esteroides', 'Video listo', 'director', 'esteroides', '', ['Relato']),
      P('H-04', 'Ranking', 'Video aprobado', 'publicador', 'ranking', '2026-12-17 10:00', ['Ranking'], '≥8'),
      P('H-05', '7 ganchos', 'Video aprobado', 'publicador', 'siete', '2026-12-17 18:00', ['Ganchos'], '≥8'),
      P('H-06', 'Minuto dos de la demo', 'Video aprobado', 'publicador', 'minuto', '2026-12-18 10:00', ['BOFU'], '≥8'),
      P('H-07', 'Software 2005 vs 2026', 'Video aprobado', 'publicador', 'software', '2026-12-18 18:00', ['TOFU'], '≥8'),
      P('H-08', 'Prospectos que piden la demo solos', 'Video aprobado', 'publicador', 'prospectos', '2026-12-19 10:00', ['BOFU'], '≥8'),
      P('H-09', 'El agente en la cocina', 'Video aprobado', 'publicador', 'cocina', '2026-12-09 11:22', ['Low poly'], '≥8')
    ],
    guion: {
      director: [
        T('Puntuando guion · Espiar a la competencia', 5, { p: 'H-01', e: 'Guion ≥8', nota: '≥8', espera: 1, av: '<b>Director</b> · guion de «Espiar a la competencia» pasa la nota. Espera tu OK.' }),
        T('Revisando «Claude con esteroides» con la lista de 21 puntos', 7),
        T('Armando la revisión diaria de las 9:00', 6, { av: '<b>Director</b> · revisión del día lista.' })],
      analista: [
        T('Revisando qué piezas cumplen 48 h publicadas', 7),
        T('Corte de métricas del miércoles', 6), T('Tablero del lunes: qué gancho ganó', 6)],
      guionista: [
        T('Guion · Dónde mira tu próximo cliente', 6, { av: '<b>Guionista</b> · guion de «Dónde mira tu próximo cliente» listo para puntuar.' }),
        T('Ganchos para «Espiar a la competencia»', 5, { av: '<b>Guionista</b> · 10 ganchos para «Espiar a la competencia».' }),
        T('10 variantes de gancho para Trial Reels', 6)],
      'editor-clon': [T('Clon y subtítulos · Prospectos que piden la demo', 7), T('Voz en ElevenLabs · Software 2005 vs 2026', 6)],
      'editor-motion': [T('Mezcla de voz a −15 LUFS · 7 ganchos', 6), T('Portada y subtítulos · Ranking', 7)],
      publicador: [T('Caption y palabra clave · 7 ganchos', 5), T('Programar borrador en Metricool', 5)],
      'media-buyer': [T('Anuncio en pausa · Minuto dos de la demo', 6), T('Revisando el CTR de los anuncios', 6)],
      'back-office': [T('Agendando auditorías de 20 minutos', 6), T('Informe semanal para Seba', 6)]
    },
    ini: { director: [0, .85], analista: [0, .4], guionista: [0, .3], 'editor-clon': [0, .5], 'editor-motion': [0, .2], publicador: [-1], 'media-buyer': [0, .6], 'back-office': [0, .35] },
    esperaPublicador: { p: 'H-02', tarea: 'Confirmar publicación · Cinco fugas' },
    cadena: {
      'H-01': { flujo: 1, editor: 'editor-motion', tareaEditor: 'Motion 3D y mezcla a −15 LUFS', dEditor: 5, tareaPublicador: 'Programar borrador en Metricool', dPublicador: 4, fechaPub: '21 dic 18:00' }
    },
    subagentes: [
      { agente: 'Espía', estado: 'trabajando', ultima_tarea: 'Espiando 5 cuentas de SaaS B2B' },
      { agente: 'Ganchos', estado: 'trabajando', ultima_tarea: '10 variantes de gancho para Trial Reels' },
      { agente: 'Voz', estado: 'listo', ultima_tarea: 'Voz de Seba lista en ElevenLabs' },
      { agente: 'Oferta y bio', estado: 'listo', ultima_tarea: 'Bio con la palabra clave del mes' },
      { agente: 'Normas', estado: 'trabajando', ultima_tarea: 'Revisando la etiqueta de IA de Meta' },
      { agente: 'Prospectador', estado: 'trabajando', ultima_tarea: 'Buscando founders de SaaS B2B' },
      { agente: 'Llamadas', estado: 'trabajando', ultima_tarea: 'Confirmando auditorías de mañana' },
      { agente: 'Presupuestos', estado: 'listo', ultima_tarea: 'Propuesta lista para enviar' },
      { agente: 'Informes', estado: 'trabajando', ultima_tarea: 'Informe semanal para Seba' },
      { agente: 'Cobranzas', estado: 'listo', ultima_tarea: 'Sin cobros vencidos' },
      { agente: 'Administrativo', estado: 'listo', ultima_tarea: 'Facturas del mes cargadas' }
    ],
    // métricas a 48 h: sin cifras hasta que el Analista cargue las reales
    metricasPendientes: true
  };
})();
