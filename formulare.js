// Einstellungen zu den vier Formularen (Positionen in PDF-Punkten, von oben gemessen).
// Nur anpassen, wenn sich ein PDF-Layout ändert. Ein Formular wird über seinen Dateinamen erkannt.
window.FORMULARE = (function () {
  'use strict';

  // Ort bei „Ort, Datum“ (das heutige Datum ergänzt die App)
  const ORT = 'Seiersberg-Pirka';

  // Anzeigenamen in der App (die Dateinamen in Drive bleiben unverändert)
  const TITEL = [
    [/datenblatt/i, 'Personaldatenblatt'],
    [/einwilligung|ds-e1/i, 'Einwilligungserklärung (DS-E1)'],
    [/mitarbeiterinfo|ds-i01/i, 'Mitarbeiterinformation (DS-I01)'],
    [/datengeheimnis|verpflichtung/i, 'Verpflichtungserklärung zum Datengeheimnis']
  ];

  // Kurzer Hinweis oben im jeweiligen Dokument
  const HINWEISE = [
    [/datenblatt/i, 'Bitte alle <b>rot markierten Felder</b> ausfüllen. Bei Status, Funktion und Ausweis <b>nur ein Kästchen</b> ankreuzen.'],
    [/einwilligung|ds-e1/i, 'Seiten 1–4 bitte durchlesen. Auf <b>Seite 5</b> bei jedem Punkt „willige ein“ oder „willige nicht ein“ ankreuzen, auf <b>Seite 6</b> unterschreiben.'],
    [/mitarbeiterinfo|ds-i01/i, 'Seiten 1–2 bitte durchlesen, auf <b>Seite 3</b> unterschreiben.'],
    [/datengeheimnis|verpflichtung/i, 'Bitte durchlesen und unten <b>unterschreiben</b>.']
  ];

  // Automatisch eingetragene Angaben (y = Grundlinie, w = maximale Breite)
  const EINTRAEGE = [
    { re: /datenblatt/i, items: [
      { f: 'nach', x: 122.4, y: 211, w: 150, size: 10 },
      { f: 'vor', x: 283.3, y: 211, w: 115, size: 10 },
      { f: 'geb', x: 119.4, y: 301, w: 60, size: 10 },
      { f: 'tel', x: 167, y: 409, w: 198, size: 10 },     // getippt auf der Angaben-Seite (Pflicht seit 2.5)
      { f: 'email', x: 167, y: 500.5, w: 198, size: 10 },
      // Seit 2.6 Adresse getippt (seit 2.12.0 immer) – Grundlinie unten in der Adresszeile (am echten PDF geprüft, 07.12.2026)
      { f: 'plz', x: 34.6, y: 241.5, w: 78, size: 10 },
      { f: 'wohnort', x: 121, y: 241.5, w: 152, size: 10 },
      { f: 'strasse', x: 282, y: 241.5, w: 180, size: 10 },
      { f: 'hausnr', x: 471, y: 241.5, w: 95, size: 10 },
      // Seit 2.7 Beruf (seit 2.12.0 immer) – Feld links unter PLZ (bis zur Linie bei 184,6)
      { f: 'beruf', x: 34.6, y: 271.3, w: 146, size: 10 }] },
    { re: /einwilligung|ds-e1/i, items: [
      { f: 'name', x: 164, y: 87, w: 204, size: 11 },
      { f: 'geb', x: 164, y: 113, w: 204, size: 11 },
      { f: 'ort', page: 5, x: 80, y: 604, w: 128, size: 10 }] },
    { re: /mitarbeiterinfo|ds-i01/i, items: [
      { f: 'name', x: 164, y: 87, w: 204, size: 11 },
      { f: 'geb', x: 164, y: 113, w: 204, size: 11 },
      { f: 'ort', page: 2, x: 80, y: 251, w: 128, size: 10 }] },
    { re: /datengeheimnis|verpflichtung/i, items: [
      { f: 'name', x: 164, y: 81.5, w: 204, size: 11 },
      { f: 'geb', x: 164, y: 107.5, w: 204, size: 11 },
      { f: 'ort', x: 72, y: 685.2, w: 126, size: 10 }] }
  ];

  // Prüfungen (page = Seite ab 0)
  // sign.r = Prüfbereich der Unterschrift [x0,y0,x1,y1], sign.hl = sichtbare Markierung
  // choices.rows = [Name, y „willige ein“, y „willige nicht ein“]
  // req.fields = [Name, [Zonen], Mindestpunkte, Markierung (optional), 'eins' (optional: je Zone ein Kästchen, genau eines ankreuzen – seit 2.7)]
  const PRUEFUNGEN = [
    { re: /datenblatt/i, req: { page: 0, fields: [
      ['PLZ', [[30.6, 215.2, 117.0, 245.1]], 4],
      ['Ort', [[117.0, 215.2, 277.9, 245.1]], 4],
      ['Straße', [[277.9, 215.2, 466.9, 245.1]], 4],
      ['Hsnr./St./Tür', [[466.9, 215.2, 569.9, 245.1]], 4],
      ['Staatsbürgerschaft', [[403.9, 245.1, 569.9, 274.9]], 4],
      ['Krankenkasse', [[30.6, 274.9, 114.0, 304.6]], 4],
      ['SV-Nr.', [[184.8, 274.9, 270.9, 304.6]], 4],
      ['Geburtsort', [[270.9, 274.9, 403.9, 304.6]], 4],
      ['Hauptdienststelle', [[206.2, 304.6, 484.9, 336.3]], 4],
      // Seit 2.12.0 kein Pflichtfeld mehr: Eintrittsdatum trägt der Bezirk ein (bleibt leer)
      ['Status (ein Kästchen)', [[34, 383.2, 140, 397.5], [34, 397.8, 140, 412.2], [34, 412.5, 140, 426.8], [34, 427.1, 140, 441.5]], 1, [30.6, 383.3, 163.6, 442.5], 'eins'],
      ['Funktion (ein Kästchen)', [[34, 500.3, 140, 514.7], [34, 514.9, 140, 529.3], [34, 529.6, 140, 544.0], [34, 544.2, 140, 558.6],
        [34, 559.0, 140, 573.4], [34, 573.6, 140, 588.0], [34, 588.3, 140, 602.7]], 1, [30.6, 499.5, 163.6, 603.6], 'eins'],
      ['Tel. privat', [[163.6, 383.3, 369.2, 413.6]], 4],
      ['E-Mail', [[163.6, 474.2, 369.2, 505.0]], 4],
      ['Schulbildung', [[30.6, 603.6, 270.1, 633.8]], 4],
      ['Ausweis: Art (ein Kästchen)', [[170, 635.7, 256, 651], [256, 635.7, 323, 651], [323, 635.7, 426, 651]], 1, [168, 635, 426, 651.5], 'eins'],
      ['Ausweis: Nummer/Angaben handschriftlich', [[30.6, 652.2, 569.9, 667.6]], 8, [30.6, 652, 569.9, 667.4]]
    ],
    // Zusätzliche Pflichtfelder bei unter 18-Jährigen (Kontaktperson, „Pflicht für RKJ“)
    minderjaehrig: [
      ['Kontaktperson: Nachname', [[30.6, 668.5, 223.6, 698.5]], 4, [30.6, 683, 223.6, 698]],
      ['Kontaktperson: Vorname', [[223.6, 668.5, 340.6, 698.5]], 4, [223.6, 683, 340.6, 698]],
      ['Kontaktperson: Tel. Nr.', [[431.9, 668.5, 569.9, 698.5]], 4, [431.9, 683, 569.9, 698]],
      ['Kontaktperson: Beziehung (ein Kästchen)', [[30.6, 714.1, 569.9, 729.9]], 1, [30.6, 714.1, 569.9, 729.9]]
    ],
    // Felder, die vorbelegt werden können: Name der Vorbelegung → Pflichtfeld, das dadurch erfüllt ist
    vorbelegt: { hauptdienststelle: 'Hauptdienststelle', tel: 'Tel. privat', email: 'E-Mail',
      plz: 'PLZ', wohnort: 'Ort', strasse: 'Straße', hausnr: 'Hsnr./St./Tür' } } },
    { re: /einwilligung|ds-e1/i, sign: { page: 5, r: [205, 527, 525, 619], hl: [216, 574, 515.4, 608] },
      choices: { page: 4, x: [408, 520], rows: [
        ['Ehrungen', 214.4, 229.6], ['Zusendungen', 286.4, 301.6], ['Bildaufnahmen', 364.5, 379.7],
        ['Interne Verwendung', 479.4, 494.7], ['Veröffentlichung', 542.2, 557.4]] } },
    { re: /mitarbeiterinfo|ds-i01/i, sign: { page: 2, r: [205, 173, 525, 265], hl: [215.4, 221, 514.8, 255] } },
    { re: /datengeheimnis|verpflichtung/i, sign: { page: 0, r: [205, 608, 525, 700], hl: [212.4, 655, 524, 689] } }
  ];

  // Vorbelegungen im Personaldatenblatt (Werte stellt der Betreuer in den Einstellungen ein)
  const VORBELEGUNG = { re: /datenblatt/i, items: [
    { f: 'hauptdienststelle', x: 210, y: 331, w: 270, size: 10 }] }; // Eintrittsdatum seit 2.12.0 leer (Bezirk)

  // Zusätzlicher Hinweis bei unter 18-Jährigen
  const HINWEIS_MINDERJAEHRIG = 'Unter 18: Bitte auch die <b>Kontaktperson</b> unten im Personaldatenblatt ausfüllen.';

  // Seit 2.4 kein sichtbarer Vermerk mehr auf den Seiten – Vorgang und Zeitpunkt stehen in den PDF-Dokumenteigenschaften.

  return { ORT, TITEL, HINWEISE, EINTRAEGE, PRUEFUNGEN, VORBELEGUNG, HINWEIS_MINDERJAEHRIG };
})();
