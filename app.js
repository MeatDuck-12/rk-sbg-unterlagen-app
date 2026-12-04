/* Unterlagen-App RK Seiersberg – App-Kern
 * Aufbau und Gestaltung wie die Volo-App. Keine Personendaten im Code oder auf GitHub:
 * Vorlagen und Versand laufen über die Schnittstelle (config.js), ausgefüllte Unterlagen bleiben bis zum Senden am Tablet.
 */
(function () {
  'use strict';

  const APP_VERSION = '2.3';
  const VERSIONEN = [
    { v: '2.3', datum: '04.12.2026', punkte: [
      'Angaben zur Person: neue Pflichtfrage „Praktikum (Volontariat)?“ mit Ja / Nein.',
      'Bei „Ja“ erscheint die Person nach dem Senden automatisch als Interessent in der Volo-App – nur Name, Telefon und Datum, keine Dokumente.',
      'Aus dem Testmodus landet sie dort als Testeintrag (gelb markiert) und kann gelöscht werden.',
      'Die Mail zeigt, ob ein Praktikum gewünscht ist.'] },
    { v: '2.2', datum: '30.11.2026', punkte: [
      'Testmodus direkt in der App ein- und ausschalten (Einstellungen → Versand). Einschalten nur mit dem Admin-Code.',
      'Der Testmodus schaltet sich nach der gewählten Zeit (höchstens 4 Stunden) selbst wieder aus.',
      'Startseite zeigt, bis wann der Testmodus läuft.'] },
    { v: '2.1', datum: '30.11.2026', punkte: [
      'Großes Unterschriftsfeld: „Groß unterschreiben“ antippen, die Unterschrift wird passend ins Dokument gesetzt.',
      'E-Mail und Telefon können auf der Angaben-Seite getippt werden – gut lesbar gedruckt im Personaldatenblatt.',
      'Vorgangsnummer im Vermerk und Prüfnummern in der Mail: Damit lässt sich nachweisen, dass ein PDF nicht verändert wurde.',
      'Einstellungen: Statistik der Erstgespräche je Monat und Versandprotokoll der letzten 30 Tage (ohne Namen).',
      'Meldungen und Rückfragen wie in der Volo-App: hell, Hinweise gelb, Rückfragen als Fenster in der Mitte, Verwerfen in Rot.',
      '„Rückgängig“ nach „Neu beginnen“ und nach dem Verwerfen.',
      'Robuster: Doppeltipp löst nichts doppelt aus, Eingaben auf der Angaben-Seite gehen nicht mehr verloren, große Schrift läuft nicht über.'] },
    { v: '2.0', datum: '30.11.2026', punkte: [
      'Neues Aussehen wie die Volo-App: roter Kopf, Karten, Fenster von unten, eigenes App-Symbol.',
      'Als App installierbar und komplett offline nutzbar – nur das Senden braucht Internet.',
      'Startseite mit „Neues Erstgespräch“, „Versand-Status“ und „Einstellungen“ (nur mit Betreuer-PIN).',
      'Unterbrochenes Erstgespräch kann fortgesetzt werden, wenn die App versehentlich geschlossen wurde.',
      'Bildschirm bleibt beim Ausfüllen an.',
      '„Nächstes Feld“ springt zur nächsten rot markierten Stelle.',
      'Fortschritt oben zeigt je Dokument: grün = vollständig, rot = es fehlt noch etwas.',
      'Hauptdienststelle und Eintrittsdatum werden vorbelegt (in den Einstellungen änderbar).',
      'Unter 18: Hinweis und Kontaktperson im Personaldatenblatt als Pflicht.',
      'Kleiner Vermerk unten auf jeder Seite, wann elektronisch ausgefüllt wurde.',
      'Begrüßungs- und Abschlusstext, Schriftgröße und Betreuer-PIN in den Einstellungen.',
      'Das „?“ öffnet die Hilfe passend zur Seite; nach einem Update erscheint kurz, was neu ist.'] },
    { v: '1.11', datum: '27.11.2026', punkte: ['Funktioniert auch ohne Internet: Unterlagen werden am Tablet gespeichert und automatisch gesendet, sobald wieder Internet da ist.',
      'Versand-Status auf der Startseite.', 'Abschlussseite zeigt, wann gesendet wurde.', 'Warnung bei versehentlichem Verlassen der App.'] },
    { v: '1.10', datum: '27.11.2026', punkte: ['Kürzerer Hinweis beim Personaldatenblatt.', 'Versionshinweise lassen sich durch Tippen daneben schließen.'] },
    { v: '1.9', datum: '27.11.2026', punkte: ['Anleitung direkt in der App.'] },
    { v: '1.8', datum: '27.11.2026', punkte: ['Versionsnummer und Änderungsprotokoll.', 'Testmodus: Mails gehen nur an die Test-Adresse.',
      'Fehler-Mail an den Betreuer, wenn das Senden scheitert (ohne Personendaten).', 'Hinweise auf der Prüfseite springen direkt zur fehlenden Stelle.', 'Kurzer Hinweis-Text je Dokument.'] },
    { v: '1.7', datum: '', punkte: ['Neue Dateinamen der Anhänge (z. B. DS-E1_Nachname-Vorname).', 'Rote Markierungen bei Einwilligungen und Unterschriften.'] },
    { v: '1.6', datum: '', punkte: ['Senden erst möglich, wenn Unterschriften, Entscheidungen und Pflichtfelder ausgefüllt sind.', 'Pflichtfelder im Personaldatenblatt rot markiert.',
      'Name und Geburtsdatum nachträglich änderbar.', 'Nach der ersten Runde direkter Sprung zur Prüfseite.'] },
    { v: '1.5', datum: '', punkte: ['Ort und Datum werden automatisch eingetragen.', 'Logo aus dem Drive-Ordner.', 'Übersichtlichere Mail und Dateinamen.'] },
    { v: '1.4', datum: '', punkte: ['Name und Geburtsdatum werden automatisch eingetragen.', 'Prüfseite mit Vorschau.', 'Fortschrittsanzeige und Zurück.', 'Strichstärke und Zoom.'] },
    { v: '1.3', datum: '', punkte: ['Radierer, Rückgängig auch fürs Radieren.'] },
    { v: '1.2', datum: '', punkte: ['Design im Stil des Österreichischen Roten Kreuzes.'] },
    { v: '1.1', datum: '', punkte: ['Alle Dokumente gemeinsam in einer Mail.'] },
    { v: '1.0', datum: '', punkte: ['Erste Version: Dokumente mit Stift ausfüllen und per Knopfdruck senden.'] }
  ];

  // ── Anleitung (nur Bedienung) ───────────────────────────────
  const ANLEITUNG = [
    ['Ablauf', [
      ['Neues Erstgespräch', 'Auf der Startseite „Neues Erstgespräch“ antippen, Vorname, Nachname und Geburtsdatum eingeben, bei „Praktikum (Volontariat)?“ Ja oder Nein antippen und „Starten“ tippen. E-Mail und Telefon können gleich dort getippt werden – sie stehen dann gut lesbar im Personaldatenblatt.'],
      ['Praktikum', 'Bei „Ja“ meldet die App die Person nach dem Senden an die Volo-App (nur Name, Telefon und Datum). Das Volo-Team sieht sie dort als Interessent. Bei „Nein“ geht nichts an die Volo-App.'],
      ['Dokumente ausfüllen', 'Die Dokumente kommen nacheinander. Oben steht kurz, was im jeweiligen Dokument zu tun ist. Mit „Weiter“ geht es zum nächsten.'],
      ['Prüfen und senden', 'Nach dem letzten Dokument kommt die Prüfseite. Ist alles ausgefüllt, „Alle senden“ tippen.'],
      ['Nächste Person', 'Nach dem Senden ist die App wieder leer und bereit für die nächste Person.']]],
    ['Schreiben', [
      ['Stift und Finger', 'Mit dem Stift wird geschrieben, mit dem Finger geblättert.'],
      ['Strichstärke', 'Oben zwischen Dünn, Mittel und Dick wählen.'],
      ['Radierer', '„Radierer“ antippen und mit dem Stift über einen Strich fahren – der ganze Strich verschwindet. Nochmal antippen zum Weiterschreiben.'],
      ['Rückgängig', 'Nimmt den letzten Schritt zurück, auch mehrmals hintereinander und auch beim Radieren.'],
      ['Größer und kleiner', 'Mit + und − oben die Ansicht vergrößern, z. B. für kleine Felder.'],
      ['Groß unterschreiben', 'Beim Unterschriftsfeld „Groß unterschreiben“ antippen, im großen Feld unterschreiben und „Übernehmen“ tippen. Die Unterschrift wird passend verkleinert eingesetzt. Mit „Rückgängig“ lässt sie sich wieder entfernen.']]],
    ['Markierungen', [
      ['Rot markierte Stellen', 'Rot umrandete Felder, Kästchen und Unterschriftsfelder müssen ausgefüllt werden. Die Markierung verschwindet, sobald dort etwas steht.'],
      ['Nächstes Feld', 'Der Knopf „Nächstes Feld“ springt zur nächsten rot markierten Stelle im Dokument.'],
      ['Automatische Einträge', 'Name, Geburtsdatum, Ort und Datum sowie Hauptdienststelle und Eintrittsdatum trägt die App selbst ein.'],
      ['Unter 18', 'Bei Personen unter 18 Jahren ist im Personaldatenblatt auch die Kontaktperson auszufüllen.']]],
    ['Korrigieren', [
      ['Zurück', 'Mit „Zurück“ oder den Nummern oben zu jedem bereits geöffneten Dokument wechseln. Das Geschriebene bleibt erhalten. Grün heißt vollständig, rot umrandet heißt, es fehlt noch etwas.'],
      ['Name oder Geburtsdatum falsch', '„Angaben“ antippen und korrigieren. Die Dokumente werden sofort angepasst.'],
      ['Neu beginnen', 'Auf der Prüfseite verwirft „Neu beginnen“ alles, z. B. bei einem falschen Start. Danach bleiben ein paar Sekunden für „Rückgängig“.'],
      ['App versehentlich geschlossen', 'Beim nächsten Öffnen erscheint auf der Startseite „Fortsetzen“. Das bisher Geschriebene ist noch da.']]],
    ['Prüfen und Senden', [
      ['Was fehlt', 'Fehlt noch etwas, steht es rot auf der Prüfseite. Antippen springt direkt zur Stelle.'],
      ['Senden', '„Alle senden“ geht erst, wenn nichts mehr fehlt. Danach zeigt die App, wann gesendet wurde.'],
      ['Senden klappt nicht', 'Nichts geht verloren: Die Unterlagen bleiben am Tablet gespeichert und werden automatisch gesendet, sobald es wieder geht.']]],
    ['Ohne Internet', [
      ['Weiterarbeiten', 'Ohne Internet kann ganz normal ausgefüllt werden. Oben im Kopf steht dann „offline“.'],
      ['Automatisch senden', 'Fertige Unterlagen warten am Tablet und gehen automatisch hinaus, sobald wieder Internet da ist.'],
      ['Versand-Status', 'Auf der Startseite zeigt „Versand-Status“, was noch wartet und was heute gesendet wurde. Dort lässt sich der Versand auch selbst anstoßen.']]],
    ['Für Betreuer', [
      ['Einstellungen', 'Nur mit der Betreuer-PIN: Schriftgröße, Texte, Vorbelegungen, Dokumente neu laden, PIN ändern und Tablet abmelden.'],
      ['Testmodus', 'Einstellungen → Versand und Testmodus: Einschalten nur mit dem Admin-Code, für 30 Minuten bis 4 Stunden. Im Testmodus gehen alle Unterlagen nur an die Betreuer-Adresse. Bei „Praktikum: Ja“ landet die Person in der Volo-App als gelb markierter Testeintrag – dort nach dem Test mit „Testeintrag löschen“ entfernen. Danach schaltet er sich selbst aus; ausschalten geht jederzeit.'],
      ['Volo-App', 'Klappt die Meldung an die Volo-App einmal nicht (z. B. kein Internet), versucht es die Schnittstelle stündlich wieder. Nach drei Fehlversuchen bekommt der Betreuer eine Mail – ohne Namen.'],
      ['Statistik und Versandprotokoll', 'In den Einstellungen: Erstgespräche je Monat und alle Sendungen der letzten 30 Tage mit Datum, Uhrzeit und Vorgangsnummer – ohne Namen.'],
      ['Vorgangsnummer', 'Steht unten auf jeder Seite und in der Mail. In der Mail stehen außerdem Prüfnummern, mit denen sich nachweisen lässt, dass ein PDF nicht verändert wurde.'],
      ['Wartende Unterlagen verwerfen', 'Im Versand-Status mit „Verwerfen“ – nur mit Betreuer-PIN, kann nicht rückgängig gemacht werden.'],
      ['App installieren', 'In Chrome: Menü ⋮ → „App installieren“. Danach startet die App wie jede andere vom Startbildschirm, im Vollbild.'],
      ['PIN vergessen', 'Nach drei falschen Versuchen kann das Tablet abgemeldet und mit einem neuen Einrichtungslink wieder eingerichtet werden. Wartende Unterlagen bleiben dabei erhalten.']]]
  ];
  const HILFE_KAPITEL = { start: 'Ablauf', neu: 'Ablauf', dokument: 'Schreiben', pruefen: 'Prüfen und Senden', fertig: 'Prüfen und Senden',
    status: 'Ohne Internet', einstellungen: 'Für Betreuer', anleitung: 'Ablauf', versionen: 'Für Betreuer' };

  const F = window.FORMULARE;
  const CFG = window.UNTERLAGEN_CONFIG || {};
  const LS = { auth: 'unt.auth', schrift: 'unt.schrift', version: 'unt.version', texte: 'unt.texte', vorbelegung: 'unt.vorbelegung', statistik: 'unt.statistik' };
  const STANDARD_TEXTE = {
    begruessung: 'Willkommen beim Roten Kreuz! Hier füllst du gemeinsam mit uns die Unterlagen für deinen Start aus.',
    abschluss: 'Danke – und herzlich willkommen im Team!'
  };
  const STANDARD_VORBELEGUNG = { hauptdienststelle: 'Seiersberg', eintritt: true };
  const ZOOMS = [1, 1.5, 2];
  const HILFETEXT = 'Stift: schreiben · Finger: blättern';

  const ICON = {
    zurueck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    dokument: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    senden: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
    zahnrad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    haken: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    uhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };

  const $app = document.getElementById('app');
  const $modal = document.getElementById('modal');
  const S = {
    auth: null, einrichtung: null, pinEingabe: '', pinErst: null, pinFehler: 0, pinMeldung: '', einrichten: false,
    vorlagen: null, vorlagenLaedt: false, test: false, gesperrt: false,
    queue: [], gesendet: [], sendet: false, sendFehler: '',
    modal: null, flow: null, entwurf: null, entsperrtBis: 0, probleme: []
  };
  // Zustand der Dokument-Ansicht
  const ED = { pdf: null, pages: [], history: [], zoom: 0, busy: false, lock: false, radierer: false, stift: 1.5 };

  // ── Hilfsfunktionen ─────────────────────────────────────────
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const z2 = (n) => String(n).padStart(2, '0');
  const heute = () => { const d = new Date(); return z2(d.getDate()) + '.' + z2(d.getMonth() + 1) + '.' + d.getFullYear(); };
  const uhr = (t) => { const d = t ? new Date(t) : new Date(); return z2(d.getHours()) + ':' + z2(d.getMinutes()); };
  const datum = (t) => { const d = new Date(t); return z2(d.getDate()) + '.' + z2(d.getMonth() + 1) + '.' + d.getFullYear(); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  function lade(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function speichere(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Speicher am Tablet voll oder gesperrt.'); } }
  const texte = () => Object.assign({}, STANDARD_TEXTE, lade(LS.texte, {}));
  const vorbelegung = () => Object.assign({}, STANDARD_VORBELEGUNG, lade(LS.vorbelegung, {}));
  const b64zuBytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const titel = (n) => { const t = F.TITEL.find((x) => x[0].test(n)); return t ? t[1] : n.replace(/\.pdf$/i, '').replace(/^\d+[_\s.-]+/, '').replace(/_+/g, ' ').trim(); };
  function gueltigesDatum(v) {
    const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v); if (!m) return false;
    const d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d && y >= 1900 && dt <= new Date();
  }
  function alter(geb) {
    const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(geb || ''); if (!m) return 99;
    const h = new Date(); let a = h.getFullYear() - +m[3];
    if (h.getMonth() + 1 < +m[2] || (h.getMonth() + 1 === +m[2] && h.getDate() < +m[1])) a--;
    return a;
  }
  const minderjaehrig = (p) => alter(p && p.geb) < 18;
  function pill(art, text) { return '<span class="pill s-' + art + '">' + esc(text) + '</span>'; }
  function logo() { return '<div class="logo" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 20 20"><rect x="7" y="2" width="6" height="16" fill="#fff"/><rect x="2" y="7" width="16" height="6" fill="#fff"/></svg></div>'; }

  // Meldungen wie in der Volo-App: hell; Hinweise gelb; mit „Rückgängig“ hell mit Knopf
  let toastTimer = null;
  function toast(text, opts) {
    opts = opts || {};
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.className = 'toast' + (opts.art === 'hinweis' ? ' t-hinweis' : '') + (opts.knopf ? ' t-aktion' : '');
    el.textContent = text;
    if (opts.knopf && opts.fn) {
      const b = document.createElement('button');
      b.className = 'toast-knopf'; b.textContent = opts.knopf;
      b.addEventListener('click', (e) => { e.stopPropagation(); clearTimeout(toastTimer); el.remove(); opts.fn(); });
      el.appendChild(b);
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), opts.knopf ? 8000 : opts.art === 'hinweis' ? 4500 : 3000);
  }
  const hinweis = (t) => toast(t, { art: 'hinweis' });

  // ── Speicher am Tablet (IndexedDB) ──────────────────────────
  let db = null;
  function idbOeffnen() {
    return new Promise((ok) => {
      try {
        const r = indexedDB.open('unterlagen-app', 1);
        r.onupgradeneeded = () => {
          const d = r.result;
          if (!d.objectStoreNames.contains('queue')) d.createObjectStore('queue', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
        };
        r.onsuccess = () => ok(r.result); r.onerror = () => ok(null);
      } catch (e) { ok(null); }
    });
  }
  function tx(store, mode, fn) {
    return new Promise((ok) => {
      if (!db) return ok(undefined);
      try {
        const t = db.transaction(store, mode), r = fn(t.objectStore(store));
        t.oncomplete = () => ok(r && r.result); t.onerror = () => ok(undefined); t.onabort = () => ok(undefined);
      } catch (e) { ok(undefined); }
    });
  }
  const kvLesen = (k) => tx('kv', 'readonly', (s) => s.get(k));
  const kvSchreiben = (k, v) => tx('kv', 'readwrite', (s) => s.put(v, k));
  const kvLoeschen = (k) => tx('kv', 'readwrite', (s) => s.delete(k));
  // Striche speicherbar machen (Strichstärke hängt am Array)
  const stricheRaus = (seiten) => (seiten || []).map((sp) => (sp || []).map((s) => ({ w: s.w || 1.5, p: s.slice() })));
  const stricheRein = (seiten) => (seiten || []).map((sp) => (sp || []).map((s) => { const a = s.p.slice(); a.w = s.w; return a; }));

  // ── Schnittstelle ───────────────────────────────────────────
  async function api(action, daten) {
    if (!CFG.apiUrl) throw new Error('Schnittstelle fehlt (config.js)');
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), action === 'senden' ? 120000 : 45000);
    try {
      const r = await fetch(CFG.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ action: action, key: S.auth && S.auth.key }, daten || {})), signal: ctrl.signal });
      const j = await r.json();
      if (j && j.fehler === 'nicht_freigeschaltet') { if (!S.gesperrt) { S.gesperrt = true; sanftRendern(); } }
      else if (j && j.ok && S.gesperrt) { S.gesperrt = false; sanftRendern(); }
      return j;
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('Zeitüberschreitung');
      throw e;
    } finally { clearTimeout(t); }
  }
  // Fehler an den Betreuer melden – nur technische Meldung, keine Personendaten
  function melden(bereich, e) {
    if (!navigator.onLine || !S.auth) return;
    let m = String((e && e.message) || e || '');
    const p = (S.flow && S.flow.person) || {};
    [p.vor, p.nach, p.geb, p.email, p.tel].filter(Boolean).forEach((t) => { m = m.split(t).join('***'); });
    api('fehler', { info: { bereich: bereich, meldung: m.slice(0, 500), version: APP_VERSION, geraet: navigator.userAgent.slice(0, 200) } }).catch(() => {});
  }

  // ── Vorlagen (leere PDFs + Logo), am Tablet gespeichert ─────
  async function vorlagenAktualisieren(laut) {
    if (!S.auth || !navigator.onLine || S.vorlagenLaedt) return;
    S.vorlagenLaedt = true;
    try {
      const r = await api('liste');
      if (!r || !r.ok) throw new Error((r && (r.meldung || r.fehler)) || 'Liste nicht erhalten');
      S.test = !!r.test; S.testBis = r.testBis || 0;
      const alt = S.vorlagen || { docs: [], bytes: {}, logo: null };
      const bytes = {};
      let neu = 0;
      for (const d of r.docs) {
        const a = alt.docs.find((x) => x.id === d.id);
        if (a && a.geaendert === d.geaendert && alt.bytes[d.id]) { bytes[d.id] = alt.bytes[d.id]; continue; }
        const f = await api('datei', { id: d.id });
        if (!f || !f.ok) throw new Error((f && (f.meldung || f.fehler)) || 'Datei nicht erhalten');
        bytes[d.id] = b64zuBytes(f.b64); neu++;
      }
      let lg = alt.logo;
      if (r.logo && (!lg || lg.geaendert !== r.logo.geaendert)) {
        const f = await api('datei', { id: r.logo.id });
        if (f && f.ok) lg = { data: 'data:' + f.mime + ';base64,' + f.b64, geaendert: r.logo.geaendert };
      } else if (!r.logo) lg = null;
      const geandert = neu > 0 || alt.docs.map((d) => d.id).join() !== r.docs.map((d) => d.id).join();
      S.vorlagen = { docs: r.docs, bytes: bytes, logo: lg, stand: geandert || !alt.stand ? new Date().toISOString() : alt.stand };
      await kvSchreiben('vorlagen', S.vorlagen);
      if (laut) toast(geandert ? 'Dokumente aktualisiert.' : 'Dokumente sind aktuell.');
      sanftRendern();
    } catch (e) {
      if (laut) toast('Dokumente konnten nicht geladen werden: ' + (e.message || e));
    } finally { S.vorlagenLaedt = false; }
  }

  // ── Warteschlange: fertige Unterlagen bleiben am Tablet, bis sie gesendet sind ──
  let sendeP = null;
  async function qLaden() {
    const alle = (await tx('queue', 'readonly', (s) => s.getAll())) || [];
    S.queue = alle.sort((a, b) => a.t - b.t);
  }
  async function qNeu(e) { S.queue.push(e); await tx('queue', 'readwrite', (s) => s.put(e)); renderStatus(); }
  async function qWeg(id) { S.queue = S.queue.filter((e) => e.id !== id); await tx('queue', 'readwrite', (s) => s.delete(id)); renderStatus(); }
  function senden() {
    if (sendeP) return sendeP.then(() => (S.queue.length ? senden() : undefined));
    sendeP = sendenLauf().finally(() => { sendeP = null; S.sendet = false; renderStatus(); sanftRendern(); });
    return sendeP;
  }
  async function sendenLauf() {
    if (!S.auth) return;
    for (const e of S.queue.slice()) {
      if (!navigator.onLine) { e.fehler = 'kein Internet'; break; }
      S.sendet = true; renderStatus();
      try {
        const r = await api('senden', { person: e.person, items: e.items, meta: { id: e.id, vorgang: e.vorgang, erfasst: e.erfasst, t: e.t } });
        if (!r || !r.ok) throw new Error((r && (r.meldung || r.fehler)) || 'Senden fehlgeschlagen');
        S.gesendet.unshift({ wer: e.person.vor + ' ' + e.person.nach, um: uhr(), n: e.items.length });
        S.sendFehler = '';
        await qWeg(e.id);
      } catch (err) {
        e.versuche = (e.versuche || 0) + 1; e.fehler = String((err && err.message) || err).slice(0, 160);
        S.sendFehler = e.fehler;
        await tx('queue', 'readwrite', (s) => s.put(e));
        if (navigator.onLine && e.versuche === 3) melden('Senden (wiederholt fehlgeschlagen)', err);
        break;
      }
    }
  }

  // ── Status-Punkt im Kopf ────────────────────────────────────
  function statusInfo() {
    const n = S.queue.length;
    if (S.sendet) return ['#FFE08A', 'sendet …'];
    if (!navigator.onLine) return ['#D6D6D6', 'offline' + (n ? ' · ' + n + ' warten' : '')];
    if (S.gesperrt) return ['#FFB4B4', 'nicht freigeschaltet'];
    if (S.sendFehler && n) return ['#FFB4B4', 'Fehler beim Senden'];
    if (n) return ['#FFE08A', n + ' warten'];
    return ['#7CE38B', 'bereit'];
  }
  function statusHtml() { const s = statusInfo(); return '<i style="background:' + s[0] + '"></i>' + esc(s[1]); }
  function renderStatus() {
    document.querySelectorAll('.js-status').forEach((el) => { el.innerHTML = statusHtml(); });
    document.querySelectorAll('.js-dot').forEach((el) => { el.style.background = statusInfo()[0]; });
  }
  function kopf(t, unter, opts) {
    opts = opts || {};
    return '<header class="kopf">' +
      (opts.zurueck ? '<a class="knopf-rund zurueck" href="' + opts.zurueck + '" aria-label="Zurück">' + ICON.zurueck + '</a>' : '') +
      '<div class="titel">' + (unter ? '<div class="unter">' + esc(unter) + '</div>' : '') + '<h1>' + esc(t) + '</h1>' +
      '<button class="syncpunkt js-status" data-act="status">' + statusHtml() + '</button></div>' +
      '<button class="knopf-rund" data-act="hilfe" data-bereich="' + esc(opts.hilfe || 'start') + '" aria-label="Hilfe">?</button></header>';
  }

  // ── Seiten ──────────────────────────────────────────────────
  const route = () => (location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] || 'start');

  function testmodusPruefen() { if (S.test && S.testBis && Date.now() > S.testBis) { S.test = false; S.testBis = 0; } }
  const testBisText = () => (S.testBis ? ' bis ' + uhr(S.testBis) + ' Uhr' + (datum(S.testBis) !== heute() ? ' (' + datum(S.testBis) + ')' : '') : '');
  function render() {
    testmodusPruefen();
    if (!S.auth) { $app.innerHTML = S.einrichtung ? seiteEinrichtung() : seiteOhneEinrichtung(); return; }
    if (S.flow) { flowRendern(); return; }
    const r = route();
    if (r !== 'einstellungen') S.entsperrtBis = 0;
    let h;
    switch (r) {
      case 'neu': h = seiteNeu(); break;
      case 'status': h = seiteStatus(); break;
      case 'einstellungen':
        if (S.entsperrtBis > Date.now()) { S.entsperrtBis = Date.now() + 10 * 60000; h = seiteEinstellungen(); }
        else { history.replaceState(null, '', '#/start'); h = seiteStart(); S.modal = { typ: 'pin', zweck: 'einstellungen' }; zeigeModal(); }
        break;
      case 'anleitung': h = seiteAnleitung(); break;
      case 'versionen': h = seiteVersionen(); break;
      default: h = seiteStart();
    }
    $app.innerHTML = '<div class="seite">' + h + '</div>';
    nachRender();
  }
  function sanftRendern() {
    renderStatus();
    if (!S.auth || S.flow) return;
    const a = document.activeElement;
    if (S.modal || (a && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(a.tagName) >= 0)) return;
    if (['neu', 'einstellungen'].indexOf(route()) >= 0) return; // Formulare nie im Hintergrund neu aufbauen
    render();
  }
  function nachRender() {
    const el = document.querySelector('.rk-logo');
    if (el && S.vorlagen && S.vorlagen.logo) el.style.backgroundImage = 'url("' + S.vorlagen.logo.data + '")';
  }

  function seiteOhneEinrichtung() {
    return '<div class="anmelden">' + logo() + '<h1>Unterlagen-App RK Seiersberg</h1>' +
      '<p>Dieses Tablet ist noch nicht eingerichtet.<br>Bitte den Einrichtungslink öffnen, den der Betreuer erstellt hat.</p></div>';
  }
  function seiteEinrichtung() {
    if (S.einrichten) return '<div class="anmelden">' + logo() + '<h1>Tablet wird eingerichtet …</h1><p>Einen Moment, die Dokumente werden geladen.</p></div>';
    return '<div class="anmelden">' + logo() + '<h1>Tablet einrichten</h1>' +
      '<p>' + (S.pinErst ? 'Bitte die Betreuer-PIN zur Bestätigung noch einmal eingeben.' : 'Lege eine 4-stellige Betreuer-PIN fest. Sie schützt die Einstellungen und das Verwerfen wartender Unterlagen.') + '</p>' +
      pinFeld() + '<p class="fehlertext">' + esc(S.pinMeldung) + '</p></div>';
  }

  function seiteStart() {
    const n = S.queue.length, v = S.vorlagen, t = texte();
    let h = kopf('Unterlagen', 'RK Seiersberg' + (S.test ? ' · Testmodus' : ''), { hilfe: 'start' }) + '<main class="inhalt">';
    if (S.gesperrt) h += '<div class="karte rot"><div class="fett">Dieses Tablet ist nicht mehr freigeschaltet.</div><div>Bitte beim Betreuer einen neuen Einrichtungslink holen. Wartende Unterlagen bleiben gespeichert.</div></div>';
    if (S.test) h += '<div class="karte gelb"><div class="fett">Testmodus aktiv' + esc(testBisText()) + '</div><div class="klein">Mails gehen nur an die Betreuer-Adresse. Danach schaltet er sich selbst aus.</div></div>';
    if (S.entwurf) {
      h += '<div class="karte gelb"><div class="fett">Unterbrochenes Erstgespräch</div><div>' + esc(S.entwurf.person.vor + ' ' + S.entwurf.person.nach) +
        ', begonnen um ' + uhr(S.entwurf.start) + ' Uhr. Das bisher Geschriebene ist noch da.</div>' +
        '<div class="knopfreihe"><button class="knopf haupt" data-act="entwurf-fortsetzen">Fortsetzen</button><button class="knopf" data-act="entwurf-verwerfen">Verwerfen</button></div></div>';
    }
    h += '<div class="karte begruessung">' + (v && v.logo ? '<div class="rk-logo" role="img" aria-label="Österreichisches Rotes Kreuz Steiermark"></div>' : logo()) +
      '<div class="wachsen gross" style="font-weight:600">' + esc(t.begruessung) + '</div></div>';
    h += '<div class="kacheln">' +
      '<button class="kachel haupt" data-act="neu">' + ICON.dokument + '<div><b>Neues Erstgespräch</b><br><span>' +
        (v ? v.docs.length + ' Dokumente ausfüllen, prüfen und senden' : 'Dokumente fehlen noch') + '</span></div></button>' +
      '<a class="kachel" href="#/status">' + ICON.senden + (n ? '<span class="badge">' + n + '</span>' : '') +
        '<div><b>Versand-Status</b><br><span>' + (n ? n + (n === 1 ? ' Unterlage wartet' : ' Unterlagen warten') : 'Alles gesendet') + '</span></div></a>' +
      '<button class="kachel" data-act="einstellungen">' + ICON.zahnrad + '<div><b>Einstellungen</b><br><span>Nur für Betreuer</span></div></button></div>';
    if (!v) h += '<div class="karte gelb"><div class="fett">Die Dokumente sind noch nicht am Tablet.</div><div class="klein">Dafür wird einmal Internet benötigt.</div>' +
      '<button class="knopf" data-act="vorlagen-laden">Jetzt laden</button></div>';
    h += '<div class="klein fussnote">Version ' + APP_VERSION + (v ? ' · Dokumente vom ' + datum(v.stand) : '') + '</div></main>';
    return h;
  }

  // Pflichtfrage Praktikum: zwei große Knöpfe (Ja / Nein), keiner vorausgewählt
  function praktikumFeld(wert) {
    const k = (v, t) => '<label class="wahlknopf"><input type="radio" name="praktikum" value="' + v + '"' + (wert === v ? ' checked' : '') + '><span>' + t + '</span></label>';
    return '<fieldset class="feld wahlfeld"><legend>Praktikum (Volontariat)?</legend><div class="wahl2">' + k('ja', 'Ja') + k('nein', 'Nein') + '</div></fieldset>';
  }
  function seiteNeu() {
    const v = S.vorlagen;
    let h = kopf('Neues Erstgespräch', 'Angaben zur Person', { zurueck: '#/start', hilfe: 'neu' }) + '<main class="inhalt">' +
      '<form class="karte" data-form="neu" autocomplete="off" novalidate>' +
      '<div class="felder2"><label class="feld">Vorname<input name="vor" autocapitalize="words"></label><label class="feld">Nachname<input name="nach" autocapitalize="words"></label></div>' +
      '<label class="feld">Geburtsdatum<input name="geb" inputmode="numeric" placeholder="TT.MM.JJJJ" data-datum></label>' +
      '<div id="neu-hinweis"></div>' +
      '<div class="felder2"><label class="feld">E-Mail <span class="klein">(optional, gut lesbar)</span><input name="email" type="email" inputmode="email" autocapitalize="off" autocomplete="off"></label>' +
      '<label class="feld">Telefon privat <span class="klein">(optional)</span><input name="tel" type="tel" inputmode="tel" autocomplete="off"></label></div>' +
      '<div class="klein">Getippte Angaben werden gedruckt ins Personaldatenblatt eingetragen. Leer lassen = dort mit Stift schreiben.</div>' +
      praktikumFeld('') +
      '<p class="fehlertext" id="neu-fehler"></p>' +
      '<button class="knopf haupt breit" type="submit">Starten</button></form>';
    if (v) {
      h += '<div class="abschnitt">Diese Dokumente werden ausgefüllt</div>' + v.docs.map((d, i) =>
        '<div class="karte" style="flex-direction:row;align-items:center"><div class="doku-icon">PDF</div><div class="wachsen"><div class="fett">' + (i + 1) + '. ' + esc(titel(d.name)) + '</div></div></div>').join('');
    } else h += '<div class="karte gelb">Die Dokumente sind noch nicht am Tablet. Bitte einmal mit Internet verbinden.</div>';
    return h + '</main>';
  }

  function seiteStatus() {
    const n = S.queue.length;
    let h = kopf('Versand-Status', statusInfo()[1], { zurueck: '#/start', hilfe: 'status' }) + '<main class="inhalt">' +
      '<div class="karte"><div class="zeile"><div class="wachsen"><div class="fett">' + (navigator.onLine ? 'Internet verbunden' : 'Kein Internet') + '</div>' +
      '<div class="klein">' + (n ? (n === 1 ? '1 Unterlage wartet' : n + ' Unterlagen warten') + ' auf Versand' : 'Alles gesendet') + (S.sendet ? ' · wird gerade gesendet …' : '') + '</div></div>' +
      '<button class="knopf klein-k" data-act="jetzt-senden"' + (n && navigator.onLine ? '' : ' disabled') + '>Jetzt senden</button></div></div>';
    h += '<div class="abschnitt">Wartet auf Versand</div>';
    if (!n) h += '<div class="leer">Nichts offen.</div>';
    S.queue.forEach((e) => {
      h += '<div class="karte eintrag"><div class="doku-icon">' + e.items.length + '</div><div class="wachsen"><div class="fett">' + esc(e.person.vor + ' ' + e.person.nach) + '</div>' +
        '<div class="klein">Erfasst ' + esc(e.erfasst) + ' · ' + e.items.length + ' Dokumente</div>' +
        (e.versuche ? '<div class="klein" style="color:var(--rot-text)">Versuche: ' + e.versuche + (e.fehler ? ' – ' + esc(e.fehler) : '') + '</div>' : '') +
        '</div><button class="knopf klein-k" data-act="verwerfen" data-id="' + esc(e.id) + '">Verwerfen</button></div>';
    });
    h += '<div class="abschnitt">Gesendet seit dem Öffnen der App</div>';
    if (!S.gesendet.length) h += '<div class="leer">Noch nichts.</div>';
    S.gesendet.forEach((x) => { h += '<div class="karte eintrag"><div class="doku-icon ok">' + ICON.haken.replace('<svg', '<svg style="width:1.2rem;height:1.2rem"') + '</div><div class="wachsen"><div class="fett">' + esc(x.wer) + '</div><div class="klein">' + esc(x.um) + ' Uhr · ' + x.n + ' Dokumente</div></div></div>'; });
    return h + '</main>';
  }

  function seiteEinstellungen() {
    const schrift = lade(LS.schrift, 1), t = texte(), vb = vorbelegung(), v = S.vorlagen;
    const eintrag = (href, text, extra) => '<a href="' + href + '">' + text + (extra ? '<span class="klein" style="margin-left:auto">' + extra + '</span>' : '<span class="pfeil">›</span>') + '</a>';
    let h = kopf('Einstellungen', 'Nur für Betreuer', { zurueck: '#/start', hilfe: 'einstellungen' }) + '<main class="inhalt">';
    h += '<div class="abschnitt">Schriftgröße</div><div class="auswahl">' + [1, 2, 3].map((s) => '<button class="chip ' + (schrift === s ? 'an' : '') +
      '" data-act="schrift" data-s="' + s + '" style="font-size:' + (0.85 + s * 0.12) + 'rem">' + ['Normal', 'Groß', 'Sehr groß'][s - 1] + '</button>').join('') + '</div>';
    h += '<div class="abschnitt">Texte</div><form class="karte" data-form="texte">' +
      '<label class="feld">Begrüßung auf der Startseite<textarea name="begruessung" maxlength="300">' + esc(t.begruessung) + '</textarea></label>' +
      '<label class="feld">Text nach dem Senden<textarea name="abschluss" maxlength="300">' + esc(t.abschluss) + '</textarea></label>' +
      '<div class="knopfreihe"><button class="knopf haupt" type="submit">Texte speichern</button><button class="knopf" type="button" data-act="texte-standard">Standardtexte</button></div></form>';
    h += '<div class="abschnitt">Vorbelegungen im Personaldatenblatt</div><form class="karte" data-form="vorbelegung">' +
      '<label class="feld">Hauptdienststelle (leer = nicht vorbelegen)<input name="hauptdienststelle" maxlength="60" value="' + esc(vb.hauptdienststelle) + '"></label>' +
      '<label class="chip" style="display:inline-flex;align-items:center;gap:0.5rem;align-self:flex-start"><input type="checkbox" name="eintritt"' + (vb.eintritt ? ' checked' : '') + ' style="width:1.2rem;height:1.2rem;margin:0"> Eintrittsdatum = Tag des Erstgesprächs</label>' +
      '<button class="knopf haupt" type="submit">Vorbelegungen speichern</button></form>';
    h += '<div class="abschnitt">Dokumente</div><div class="karte">' +
      (v ? v.docs.map((d, i) => '<div class="zeile"><div class="doku-icon">PDF</div><div class="wachsen fett">' + (i + 1) + '. ' + esc(titel(d.name)) + '</div></div>').join('') +
        '<div class="klein">Stand am Tablet: ' + datum(v.stand) + ' · Logo ' + (v.logo ? 'vorhanden' : 'fehlt') + '</div>' : '<div>Noch keine Dokumente am Tablet.</div>') +
      '<button class="knopf" data-act="vorlagen-laden"' + (navigator.onLine ? '' : ' disabled') + '>Dokumente neu laden</button></div>';
    h += statistikHtml();
    h += '<div class="abschnitt">Versand und Testmodus</div><div class="karte">' +
      (S.test ? '<div class="zeile"><div class="wachsen"><div class="fett">Testmodus ist an' + esc(testBisText()) + '</div><div class="klein">Mails gehen nur an die Betreuer-Adresse und zählen nicht zur Statistik.</div></div>' + pill('due', 'Test') + '</div>' +
          '<button class="knopf" data-act="testmodus-aus"' + (navigator.onLine ? '' : ' disabled') + '>Testmodus jetzt ausschalten</button>'
        : '<div><div class="fett">Testmodus ist aus</div><div class="klein">Mails gehen an die Zieladresse. Einschalten nur mit dem Admin-Code.</div></div>' +
          '<button class="knopf" data-act="testmodus-an"' + (navigator.onLine ? '' : ' disabled') + '>Testmodus einschalten …</button>') +
      '<a class="knopf" href="#/status">Versand-Status öffnen</a></div>';
    h += '<div class="abschnitt">Hilfe und Info</div><div class="karte menue" style="padding:0 0.875rem">' + eintrag('#/anleitung', 'Anleitung der App') + eintrag('#/versionen', 'Versionen', 'Version ' + APP_VERSION) + '</div>';
    h += '<div class="abschnitt">Tablet</div><div class="karte menue" style="padding:0 0.875rem"><button data-act="pin-aendern">Betreuer-PIN ändern<span class="pfeil">›</span></button>' +
      '<button data-act="abmelden">Tablet abmelden<span class="pfeil">›</span></button></div>';
    return h + '</main>';
  }

  // Statistik (Erstgespräche je Monat) und Versandprotokoll (30 Tage) – ohne Namen, gespeichert bei der Schnittstelle
  function statistikHtml() {
    const d = lade(LS.statistik, null);
    let h = '<div class="abschnitt">Statistik</div><div class="karte">';
    if (!d) return h + '<div class="klein">Noch keine Daten geladen' + (navigator.onLine ? ' …' : ' – dafür wird Internet benötigt.') + '</div></div>';
    const monate = [], jetzt = new Date();
    for (let i = 11; i >= 0; i--) { const m = new Date(jetzt.getFullYear(), jetzt.getMonth() - i, 1); monate.push(m.getFullYear() + '-' + z2(m.getMonth() + 1)); }
    const werte = monate.map((m) => (d.statistik[m] || { n: 0, m: 0 })), max = Math.max(1, ...werte.map((w) => w.n));
    const summe = werte.reduce((a, w) => a + w.n, 0), jahr = String(jetzt.getFullYear());
    const imJahr = Object.keys(d.statistik).filter((k) => k.indexOf(jahr) === 0).reduce((a, k) => a + d.statistik[k].n, 0);
    const kurz = ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    h += '<div class="zahlen"><div><b>' + (werte[11].n) + '</b>diesen Monat</div><div><b>' + imJahr + '</b>im Jahr ' + jahr + '</div><div><b>' + summe + '</b>letzte 12 Monate</div></div>' +
      '<div class="mini-diagramm" role="img" aria-label="Erstgespräche je Monat, letzte 12 Monate">' + werte.map((w, i) =>
        '<div><span>' + (w.n || '') + '</span><i style="height:' + Math.round(w.n / max * 100) + '%"></i>' + kurz[+monate[i].slice(5) - 1] + '</div>').join('') + '</div>' +
      '<div class="klein">Gesendete Erstgespräche ohne Testmodus' + (werte.some((w) => w.m) ? '; davon unter 18: ' + werte.reduce((a, w) => a + w.m, 0) : '') + '. Stand: ' + esc(d.geladen) + '</div></div>';
    h += '<div class="abschnitt">Versandprotokoll (30 Tage)</div><div class="karte">';
    if (!d.protokoll.length) h += '<div class="leer">Noch nichts gesendet.</div>';
    else h += d.protokoll.slice().reverse().map((x) => '<div class="verlauf-eintrag"><b>' + esc(x.gesendet) + '</b> · ' + x.n + ' Dokumente' +
      (x.verzoegert ? ' · <span class="klein">erfasst ' + esc(x.erfasst) + ', verzögert gesendet</span>' : '') + (x.test ? ' · ' + pill('due', 'Test') : '') +
      (x.vorgang ? ' · <span class="klein">Vorgang ' + esc(x.vorgang) + '</span>' : '') + '</div>').join('');
    return h + '</div>';
  }
  async function statistikLaden() {
    if (!navigator.onLine || !S.auth) return;
    try {
      const r = await api('statistik');
      if (r && r.ok) { speichere(LS.statistik, { statistik: r.statistik || {}, protokoll: r.protokoll || [], geladen: heute() + ' ' + uhr() }); if (route() === 'einstellungen' && !S.modal) render(); }
    } catch (e) { /* dann alter Stand */ }
  }

  function seiteAnleitung() {
    return kopf('Anleitung', 'So funktioniert die App', { zurueck: '#/start', hilfe: 'anleitung' }) + '<main class="inhalt">' +
      ANLEITUNG.map((k, i) => '<details class="anl"' + (i === 0 ? ' open' : '') + '><summary>' + esc(k[0]) + '</summary>' +
        k[1].map((p) => '<div class="anl-punkt"><div class="fett">' + esc(p[0]) + '</div><div>' + esc(p[1]) + '</div></div>').join('') + '</details>').join('') +
      '<div class="klein fussnote">Version ' + APP_VERSION + '</div></main>';
  }
  function seiteVersionen() {
    return kopf('Versionen', 'Was sich geändert hat', { zurueck: '#/start', hilfe: 'versionen' }) + '<main class="inhalt">' + VERSIONEN.map((v, i) =>
      '<div class="karte' + (i === 0 ? ' gruen' : '') + '"><div class="zeile"><span class="gross wachsen">Version ' + v.v + '</span>' + (i === 0 ? pill('ok', 'installiert') : '') +
      '<span class="klein">' + esc(v.datum) + '</span></div><ul class="versionen">' + v.punkte.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></div>').join('') + '</main>';
  }

  // ── Fenster ─────────────────────────────────────────────────
  function fenster(t, inhalt) {
    return '<div class="ueberlagerung" data-act="fenster-hintergrund"><div class="fenster" role="dialog" aria-modal="true" aria-label="' + esc(t) + '">' +
      '<div class="fenster-kopf"><h2>' + esc(t) + '</h2><button class="schliessen" data-act="fenster-zu" aria-label="Schließen">×</button></div>' + inhalt + '</div></div>';
  }
  function zeigeModal() {
    $modal.innerHTML = S.modal ? modalHtml() : '';
    document.body.style.overflow = S.modal ? 'hidden' : '';
  }
  function modalHtml() {
    const m = S.modal;
    switch (m.typ) {
      case 'hilfe': return fenster('Hilfe', hilfeHtml(m));
      case 'neu': return fenster('Neu in Version ' + APP_VERSION, '<ul class="versionen" style="gap:0.5rem">' + VERSIONEN[0].punkte.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
        '<div class="knopfreihe"><button class="knopf haupt" data-act="fenster-zu">Verstanden</button><a class="knopf" href="#/versionen" data-act="fenster-zu-link">Alle Versionen</a></div>');
      case 'pin': {
        const txt = { einstellungen: 'Betreuer-PIN eingeben, um die Einstellungen zu öffnen.', verwerfen: 'Betreuer-PIN eingeben, um die Unterlagen zu verwerfen.',
          'pin-alt': 'Bisherige Betreuer-PIN eingeben.', 'pin-neu': 'Neue 4-stellige Betreuer-PIN festlegen.', 'pin-neu2': 'Neue PIN zur Bestätigung noch einmal eingeben.' }[m.zweck] || '';
        return fenster('Betreuer-PIN', '<p style="margin:0;text-align:center">' + esc(txt) + '</p>' + pinFeld() + '<p class="fehlertext" style="text-align:center">' + esc(S.pinMeldung) + '</p>' +
          (S.pinFehler >= 3 && ['einstellungen', 'verwerfen', 'pin-alt'].indexOf(m.zweck) >= 0 ? '<button class="dezent" data-act="pin-vergessen">PIN vergessen?</button>' : ''));
      }
      case 'angaben': {
        const p = S.flow.person;
        return fenster('Angaben ändern', '<form data-form="angaben" style="display:flex;flex-direction:column;gap:0.75rem" novalidate>' +
          '<div class="felder2"><label class="feld">Vorname<input name="vor" value="' + esc(p.vor) + '"></label><label class="feld">Nachname<input name="nach" value="' + esc(p.nach) + '"></label></div>' +
          '<label class="feld">Geburtsdatum<input name="geb" inputmode="numeric" placeholder="TT.MM.JJJJ" data-datum value="' + esc(p.geb) + '"></label>' +
          '<div class="felder2"><label class="feld">E-Mail (optional)<input name="email" type="email" inputmode="email" autocapitalize="off" value="' + esc(p.email || '') + '"></label>' +
          '<label class="feld">Telefon privat (optional)<input name="tel" type="tel" inputmode="tel" value="' + esc(p.tel || '') + '"></label></div>' +
          praktikumFeld(p.praktikum === true ? 'ja' : p.praktikum === false ? 'nein' : '') +
          '<p class="fehlertext" id="angaben-fehler"></p><button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'frage': return '<div class="frage-ueberlagerung" data-act="fenster-hintergrund"><div class="frage-fenster" role="alertdialog" aria-modal="true" aria-label="' + esc(m.titel) + '">' +
        '<div class="frage-text"><p>' + esc(m.titel) + '</p><p class="frage-zusatz">' + esc(m.text) + '</p></div>' +
        '<div class="frage-knoepfe"><button class="knopf" data-act="fenster-zu">Abbrechen</button><button class="knopf ' + (m.gefahr === false ? 'haupt' : 'gefahr-voll') + '" data-act="frage-ja">' + esc(m.ja) + '</button></div></div></div>';
      case 'hinweis': return '<div class="frage-ueberlagerung" data-act="fenster-hintergrund"><div class="frage-fenster" role="alertdialog" aria-modal="true" aria-label="Hinweis">' +
        '<div class="frage-text"><p>' + esc(m.titel || 'Hinweis') + '</p><p class="frage-zusatz">' + esc(m.text) + '</p></div>' +
        '<div class="frage-knoepfe"><button class="knopf haupt" data-act="fenster-zu">OK</button></div></div></div>';
      case 'testmodus': return fenster('Testmodus einschalten', '<form data-form="testmodus" style="display:flex;flex-direction:column;gap:0.75rem" autocomplete="off">' +
        '<div class="hinweis-box">Im Testmodus gehen alle Unterlagen nur an die Betreuer-Adresse – nicht an die Zieladresse. Nur zum Ausprobieren verwenden.</div>' +
        '<label class="feld">Admin-Code<input name="code" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
        '<div class="feld">Dauer<div class="auswahl">' + [[30, '30 Min.'], [60, '1 Stunde'], [120, '2 Stunden'], [240, '4 Stunden']].map((d) =>
          '<label class="chip"><input type="radio" name="minuten" value="' + d[0] + '"' + (d[0] === 60 ? ' checked' : '') + ' style="width:1.1rem;height:1.1rem;margin:0"> ' + d[1] + '</label>').join('') + '</div></div>' +
        '<p class="fehlertext" id="test-fehler"></p><button class="knopf haupt breit" type="submit">Einschalten</button>' +
        '<div class="klein" style="text-align:center">Danach schaltet er sich selbst wieder aus.</div></form>');
      case 'unterschrift': return fenster('Groß unterschreiben', '<div class="unterschrift-feld"><canvas id="u-feld"></canvas><span id="u-platz">Hier mit dem Stift unterschreiben</span></div>' +
        '<div class="knopfreihe"><button class="knopf" data-act="u-leeren">Neu</button><button class="knopf haupt" data-act="u-uebernehmen">Übernehmen</button></div>' +
        '<div class="klein" style="text-align:center">Die Unterschrift wird passend verkleinert ins Unterschriftsfeld gesetzt.</div>');
    }
    return '';
  }
  function hilfeHtml(m) {
    let k = m.kapitel !== undefined ? m.kapitel : ANLEITUNG.findIndex((x) => x[0] === (HILFE_KAPITEL[m.bereich] || 'Ablauf'));
    if (k < 0) k = 0;
    const kap = ANLEITUNG[k];
    return '<div class="abschnitt" style="margin-top:0">Anleitung · ' + esc(kap[0]) + '</div><div class="karte" style="gap:0;padding:0">' +
      kap[1].map((p) => '<div class="anl-punkt" style="padding-top:0.8rem"><div class="fett">' + esc(p[0]) + '</div><div>' + esc(p[1]) + '</div></div>').join('') + '</div>' +
      '<div class="klein">Weitere Kapitel:</div><div class="auswahl">' + ANLEITUNG.map((x, i) => (i === k ? '' : '<button class="chip" data-act="hilfe-kapitel" data-k="' + i + '">' + esc(x[0]) + '</button>')).join('') + '</div>' +
      '<div class="knopfreihe">' + (S.flow ? '' : '<a class="knopf" href="#/anleitung" data-act="fenster-zu-link">Ganze Anleitung</a>') + '<button class="knopf haupt" data-act="fenster-zu">Schließen</button></div>' +
      '<div class="klein" style="text-align:center">Version ' + APP_VERSION + '</div>';
  }
  function frage(titelText, text, ja, fn) { S.modal = { typ: 'frage', titel: titelText, text: text, ja: ja }; S.frageFn = fn; zeigeModal(); }

  // ── Betreuer-PIN ────────────────────────────────────────────
  function pinFeld() {
    let punkte = '';
    for (let i = 0; i < 4; i++) punkte += '<i class="' + (i < S.pinEingabe.length ? 'voll' : '') + '"></i>';
    let tasten = '';
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach((t) => {
      tasten += t ? '<button data-act="pin" data-t="' + t + '" aria-label="' + (t === '⌫' ? 'Löschen' : t) + '">' + t + '</button>' : '<span></span>';
    });
    return '<div class="pinpunkte" aria-label="' + S.pinEingabe.length + ' von 4 Ziffern">' + punkte + '</div><div class="tastatur">' + tasten + '</div>';
  }
  async function sha(text) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  async function pinHash(pin) { const salt = uid(); return { salt: salt, hash: await sha(salt + ':' + pin) }; }
  async function pinStimmt(pin) { return !!(S.auth && S.auth.pin) && (await sha(S.auth.pin.salt + ':' + pin)) === S.auth.pin.hash; }
  function pinNeuZeigen() { if (S.auth) zeigeModal(); else render(); }
  function pinFalsch(text) {
    S.pinMeldung = text; S.pinEingabe = ''; pinNeuZeigen();
    const el = document.querySelector('.pinpunkte');
    if (el) { el.classList.add('falsch'); setTimeout(() => el.classList.remove('falsch'), 400); }
    if (navigator.vibrate) navigator.vibrate(120);
  }
  async function pinTaste(t) {
    if (t === '⌫') S.pinEingabe = S.pinEingabe.slice(0, -1);
    else if (S.pinEingabe.length < 4) S.pinEingabe += t;
    S.pinMeldung = '';
    pinNeuZeigen();
    if (S.pinEingabe.length === 4) setTimeout(pinFertig, 120);
  }
  async function pinFertig() {
    const p = S.pinEingabe; S.pinEingabe = '';
    if (!S.auth) {
      if (!S.pinErst) { S.pinErst = p; render(); return; }
      if (S.pinErst !== p) { S.pinErst = null; pinFalsch('Die PINs stimmen nicht überein. Bitte neu festlegen.'); return; }
      await einrichten(p); return;
    }
    const m = S.modal || {};
    if (m.zweck === 'pin-neu') { S.modal = { typ: 'pin', zweck: 'pin-neu2', neu: p }; zeigeModal(); return; }
    if (m.zweck === 'pin-neu2') {
      if (m.neu !== p) { S.modal = { typ: 'pin', zweck: 'pin-neu' }; pinFalsch('Stimmt nicht überein – bitte neu festlegen.'); return; }
      S.auth.pin = await pinHash(p); speichere(LS.auth, S.auth); S.modal = null; zeigeModal(); toast('Betreuer-PIN geändert.'); return;
    }
    if (!(await pinStimmt(p))) { S.pinFehler++; pinFalsch('Falsche PIN.'); return; }
    S.pinFehler = 0; S.modal = null; zeigeModal();
    if (m.zweck === 'einstellungen') { S.entsperrtBis = Date.now() + 10 * 60000; if (route() === 'einstellungen') render(); else location.hash = '#/einstellungen'; statistikLaden(); }
    else if (m.zweck === 'verwerfen') {
      const e = S.queue.find((x) => x.id === m.id);
      if (e) frage('Unterlagen verwerfen?', 'Die Unterlagen von ' + e.person.vor + ' ' + e.person.nach + ' werden endgültig vom Tablet gelöscht und nicht gesendet.', 'Endgültig verwerfen',
        async () => { await qWeg(e.id); render(); toast('Unterlagen verworfen.', { knopf: 'Rückgängig', fn: async () => { await qNeu(e); render(); toast('Wiederhergestellt.'); } }); });
    } else if (m.zweck === 'pin-alt') { S.modal = { typ: 'pin', zweck: 'pin-neu' }; zeigeModal(); }
  }

  // ── Einrichtung des Tablets ─────────────────────────────────
  async function einrichten(pin) {
    S.einrichten = true; render();
    try {
      const r = await fetch(CFG.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'aktivieren', code: S.einrichtung, geraet: navigator.userAgent.slice(0, 120) }) }).then((x) => x.json());
      if (!r || !r.ok) throw new Error(r && r.meldung ? r.meldung : 'Einrichtung fehlgeschlagen.');
      S.auth = { key: r.key, pin: await pinHash(pin), seit: new Date().toISOString() };
      speichere(LS.auth, S.auth);
      S.einrichtung = null; S.einrichten = false; S.pinErst = null;
      history.replaceState(null, '', location.pathname + '#/start');
      speichere(LS.version, APP_VERSION);
      render();
      toast('Tablet eingerichtet.');
      await vorlagenAktualisieren(true);
      if (S.queue.length) senden();
    } catch (e) {
      S.einrichten = false; S.pinErst = null;
      S.pinMeldung = navigator.onLine ? (e.message || String(e)) : 'Für die Einrichtung wird Internet benötigt.';
      render();
    }
  }
  async function abmelden() {
    S.auth = null; S.vorlagen = null; S.entsperrtBis = 0; S.modal = null; zeigeModal();
    try { localStorage.removeItem(LS.auth); } catch (e) { /* egal */ }
    await kvLoeschen('vorlagen');
    history.replaceState(null, '', location.pathname);
    render();
  }

  // ── Erfassung (Ablauf eines Erstgesprächs) ──────────────────
  async function erfassungStarten(person) {
    const v = S.vorlagen;
    const bytes = {};
    v.docs.forEach((d) => { bytes[d.id] = v.bytes[d.id]; });
    const vb = vorbelegung();
    S.flow = { id: uid(), person: person, docs: v.docs.map((d) => ({ id: d.id, name: d.name })), bytes: bytes, store: [], idx: 0, maxReached: 0,
      ansicht: null, start: Date.now(), vorbelegung: { hauptdienststelle: (vb.hauptdienststelle || '').trim(), eintritt: vb.eintritt ? heute() : '' } };
    history.pushState(null, '', '#/erfassung');
    wachHalten(true);
    await go(0);
  }
  function flowRendern() {
    const fl = S.flow;
    if (fl.ansicht === 'pruefen') pruefenZeigen();
    else if (fl.ansicht === 'fertig') { $app.innerHTML = fertigHtml(); }
    else if (!document.getElementById('d-seiten')) go(fl.idx);
  }
  function wert(f) {
    const fl = S.flow, p = fl.person;
    return { vor: p.vor, nach: p.nach, name: p.vor + ' ' + p.nach, geb: p.geb, ort: F.ORT + ', ' + datum(fl.start),
      hauptdienststelle: fl.vorbelegung.hauptdienststelle, eintritt: fl.vorbelegung.eintritt, email: p.email, tel: p.tel }[f] || '';
  }
  function eintraegeFuer(name, pi) {
    const g = F.EINTRAEGE.find((x) => x.re.test(name));
    let liste = g ? g.items.slice() : [];
    if (F.VORBELEGUNG.re.test(name)) liste = liste.concat(F.VORBELEGUNG.items);
    return liste.filter((it) => (it.page || 0) === pi).map((it) => Object.assign({}, it, { text: wert(it.f) })).filter((it) => it.text);
  }
  function eintraegeZeichnen(ctx, k, liste) {
    ctx.fillStyle = '#000'; ctx.textBaseline = 'alphabetic';
    liste.forEach((f) => {
      const font = (s) => (s * k) + 'px Helvetica,Arial,sans-serif';
      let sz = f.size; ctx.font = font(sz);
      while (sz > 6 && ctx.measureText(f.text).width / k > f.w) { sz -= 0.5; ctx.font = font(sz); }
      ctx.fillText(f.text, f.x * k, f.y * k);
    });
  }
  function malen(ctx, k, striche, minW) {
    ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#14246B';
    striche.forEach((s) => {
      ctx.lineWidth = Math.max((s.w || 1.5) * k, minW || 0);
      s.forEach((p, i) => { const a = s[i - 1] || p; ctx.beginPath(); ctx.moveTo(a[0] * k, a[1] * k); ctx.lineTo(p[0] * k, p[1] * k); ctx.stroke(); });
    });
  }

  // Prüfungen: Pflichtfelder (ohne vorbelegte, bei unter 18 mit Kontaktperson), Entscheidungen, Unterschriften
  function pruefung(name) {
    const c = F.PRUEFUNGEN.find((x) => x.re.test(name));
    if (!c || !c.req) return c || null;
    const fl = S.flow, vb = c.req.vorbelegt || {};
    let fields = c.req.fields.filter((f) => !Object.keys(vb).some((k) => vb[k] === f[0] && wert(k)));
    if (minderjaehrig(fl.person)) fields = fields.concat(c.req.minderjaehrig || []);
    return Object.assign({}, c, { req: Object.assign({}, c.req, { fields: fields }) });
  }
  function imBereich(striche, r) {
    let n = 0;
    (striche || []).forEach((s) => s.forEach((q) => { if (q[0] >= r[0] && q[0] <= r[2] && q[1] >= r[1] && q[1] <= r[3]) n++; }));
    return n;
  }
  const inZonen = (striche, zonen) => zonen.reduce((n, z) => n + imBereich(striche, z), 0);
  function wahl(st, x0, x1, a, b) {
    const e = imBereich(st, [x0, a - 2, x1, a + 13]), n = imBereich(st, [x0, b - 2, x1, b + 13]);
    return !e && !n ? 'fehlt' : e && n && e < 3 * n && n < 3 * e ? 'beide' : 'ok';
  }
  function markierungenFuer(name, pi) {
    const c = pruefung(name), out = [];
    if (!c) return out;
    if (c.req && c.req.page === pi) c.req.fields.forEach((f) => out.push({ r: f[3] || f[1][0], fertig: (st) => inZonen(st, f[1]) >= f[2] }));
    if (c.choices && c.choices.page === pi) {
      const x0 = c.choices.x[0], x1 = c.choices.x[1];
      c.choices.rows.forEach((row) => out.push({ r: [x0 + 1, row[1] - 3, x1 + 2, row[2] + 14], fertig: (st) => wahl(st, x0, x1, row[1], row[2]) === 'ok' }));
    }
    if (c.sign && c.sign.page === pi) out.push({ r: c.sign.hl || c.sign.r, unterschrift: true, fertig: (st) => imBereich(st, c.sign.r) >= 6 });
    return out.sort((a, b) => a.r[1] - b.r[1]);
  }
  function pruefeDok(i) {
    const fl = S.flow, s = fl.store[i] || { strokes: [] }, c = pruefung(fl.docs[i].name), out = [];
    if (!c) return out;
    if (c.choices) {
      const st = s.strokes[c.choices.page], miss = [], beide = [];
      c.choices.rows.forEach((row) => { const r = wahl(st, c.choices.x[0], c.choices.x[1], row[1], row[2]); if (r === 'fehlt') miss.push(row[0]); else if (r === 'beide') beide.push(row[0]); });
      const n = c.choices.rows.length, d = [];
      if (miss.length) d.push('fehlt: ' + miss.join(', '));
      if (beide.length) d.push('„willige ein“ und „willige nicht ein“ markiert: ' + beide.join(', '));
      const erste = c.choices.rows.find((row) => miss.indexOf(row[0]) >= 0 || beide.indexOf(row[0]) >= 0);
      out.push({ ok: !d.length, page: c.choices.page, y: erste ? erste[1] : 0,
        text: 'Seite ' + (c.choices.page + 1) + ': ' + (n - miss.length - beide.length) + ' von ' + n + ' Entscheidungen markiert' + (d.length ? ' (' + d.join('; ') + ')' : '') });
    }
    if (c.req) {
      const st = s.strokes[c.req.page], mf = c.req.fields.filter((f) => inZonen(st, f[1]) < f[2]);
      out.push({ ok: !mf.length, page: c.req.page, y: mf.length ? (mf[0][3] || mf[0][1][0])[1] : 0,
        text: mf.length ? 'Pflichtfelder fehlen (' + mf.length + '): ' + mf.map((f) => f[0]).join(', ') : 'Alle Pflichtfelder ausgefüllt' });
    }
    if (c.sign) {
      const ok = imBereich(s.strokes[c.sign.page], c.sign.r) >= 6;
      out.push({ ok: ok, page: c.sign.page, y: (c.sign.hl || c.sign.r)[1], text: ok ? 'Unterschrift vorhanden' : 'Unterschrift fehlt' });
    }
    return out;
  }
  const hatTinte = (i) => { const s = S.flow.store[i]; return !!s && s.strokes.some((a) => a && a.length); };
  function probleme() {
    const out = [];
    if (typeof S.flow.person.praktikum !== 'boolean') out.push({ angaben: true, text: 'Angaben: Praktikum (Volontariat) – Ja oder Nein antippen' });
    S.flow.docs.forEach((d, i) => {
      const t = titel(d.name), cs = pruefeDok(i);
      if (!hatTinte(i) && !cs.length) out.push({ i: i, page: 0, y: 0, text: t + ': noch keine Eintragungen' });
      cs.filter((c) => !c.ok).forEach((c) => out.push({ i: i, page: c.page, y: c.y, text: t + ' – ' + c.text }));
    });
    return out;
  }
  const dokOk = (i) => !!S.flow.store[i] && (pruefeDok(i).length ? pruefeDok(i).every((c) => c.ok) : hatTinte(i));

  function schritteHtml() {
    const fl = S.flow, n = fl.docs.length;
    let h = '';
    for (let i = 0; i <= n; i++) {
      const jetzt = fl.ansicht === 'pruefen' ? i === n : i === fl.idx;
      let cls = 'schritt';
      if (jetzt) cls += ' jetzt';
      else if (i < n && i <= fl.maxReached && fl.store[i]) cls += dokOk(i) ? ' fertig' : ' gesehen';
      else if (i === n && fl.maxReached >= n) cls += ' gesehen';
      const geht = !jetzt && i <= fl.maxReached;
      h += '<button class="' + cls + (geht ? ' geht' : '') + '"' + (geht ? ' data-act="schritt" data-i="' + i + '"' : ' aria-disabled="true"') +
        ' aria-label="' + (i < n ? 'Dokument ' + (i + 1) : 'Prüfen') + '">' + (i < n ? i + 1 : 'Prüfen') + '</button>';
    }
    return h;
  }

  function sichern() {
    const fl = S.flow;
    if (fl && fl.ansicht === 'dokument' && ED.pdf && ED.pages.length) fl.store[fl.idx] = { strokes: ED.pages.map((p) => p.strokes), history: ED.history };
    ED.pages = []; ED.pdf = null;
  }
  async function go(i, pg, y) {
    if (ED.lock || ED.busy) return;
    ED.lock = true;
    try {
      sichern();
      const fl = S.flow;
      fl.idx = i; fl.maxReached = Math.max(fl.maxReached, i);
      if (i >= fl.docs.length) { fl.ansicht = 'pruefen'; entwurfSpeichern(true); await pruefenZeigen(); }
      else { fl.ansicht = 'dokument'; entwurfSpeichern(true); await dokumentOeffnen(pg, y); }
    } catch (e) {
      toast('Fehler: ' + (e.message || e)); melden('Dokument öffnen', e);
    } finally { ED.lock = false; }
  }

  // ── Dokument-Ansicht ────────────────────────────────────────
  function dokumentGeruest() {
    return '<div class="pdf-ansicht" id="editor">' +
      '<div class="pdf-kopf"><div class="pdf-titel"><div id="d-titel"></div><div class="pdf-unter"><i class="js-dot"></i><span id="d-unter"></span></div></div>' +
      '<button class="knopf-rund text-rund" data-act="angaben">Angaben</button>' +
      '<button class="knopf-rund" data-act="zoom" data-d="-1" aria-label="Verkleinern">−</button>' +
      '<button class="knopf-rund" data-act="zoom" data-d="1" aria-label="Vergrößern">+</button>' +
      '<button class="knopf-rund" data-act="hilfe" data-bereich="dokument" aria-label="Hilfe">?</button></div>' +
      '<div class="werkzeuge"><nav class="schritte" id="d-schritte" aria-label="Fortschritt"></nav>' +
      '<button class="knopf klein-k" data-act="naechstes-feld" id="d-naechstes">Nächstes Feld</button>' +
      '<div class="segment" role="group" aria-label="Strichstärke">' +
      [[0.9, 'Dünn', 1], [1.5, 'Mittel', 2], [2.8, 'Dick', 4]].map((s) => '<button data-act="stift" data-w="' + s[0] + '" class="' + (ED.stift === s[0] ? 'an' : '') + '"><i style="height:' + s[2] + 'px"></i>' + s[1] + '</button>').join('') +
      '</div></div>' +
      '<div class="hinweis-box pdf-hinweis" id="d-hinweis"></div>' +
      '<div class="pdf-seiten" id="d-seiten"></div>' +
      '<div class="pdf-fuss"><button class="knopf" data-act="dok-zurueck" id="d-zurueck">Zurück</button><button class="knopf" data-act="undo">Rückgängig</button>' +
      '<button class="knopf" data-act="radierer" id="d-radierer">Radierer</button><span class="meldung" id="d-meldung"></span>' +
      '<button class="knopf haupt" data-act="weiter" id="d-weiter">Weiter</button></div></div>';
  }
  async function dokumentOeffnen(pg, y) {
    const fl = S.flow, d = fl.docs[fl.idx], n = fl.docs.length;
    if (!document.getElementById('d-seiten')) $app.innerHTML = dokumentGeruest();
    renderStatus();
    ED.radierer = false; document.getElementById('d-radierer').classList.remove('an');
    document.getElementById('d-meldung').textContent = HILFETEXT;
    document.getElementById('d-titel').textContent = titel(d.name);
    document.getElementById('d-unter').textContent = 'Dokument ' + (fl.idx + 1) + ' von ' + n + ' · ' + fl.person.vor + ' ' + fl.person.nach;
    document.getElementById('d-zurueck').disabled = fl.idx === 0;
    document.getElementById('d-weiter').textContent = fl.maxReached >= n ? 'Zur Prüfung' : fl.idx === n - 1 ? 'Prüfen' : 'Weiter';
    const hw = F.HINWEISE.find((x) => x[0].test(d.name));
    let hinweis = hw ? hw[1] : '';
    if (minderjaehrig(fl.person) && F.VORBELEGUNG.re.test(d.name)) hinweis += (hinweis ? ' ' : '') + F.HINWEIS_MINDERJAEHRIG;
    const hb = document.getElementById('d-hinweis'); hb.hidden = !hinweis; hb.innerHTML = hinweis;
    document.getElementById('d-schritte').innerHTML = schritteHtml();
    const seiten = document.getElementById('d-seiten');
    seiten.innerHTML = '<div class="laden">Lade …</div>'; seiten.scrollTop = 0;
    ED.zoom = 0;
    const s = fl.store[fl.idx];
    ED.history = s ? s.history || [] : [];
    const pdfjs = await pdfjsLaden();
    ED.pdf = await pdfjs.getDocument({ data: fl.bytes[d.id].slice() }).promise;
    ED.pages = s ? s.strokes.map((st) => ({ strokes: st })) : [];
    await seitenZeichnen();
    if (pg || y) {
      const w = ED.pages[pg || 0];
      if (w) seiten.scrollTop = Math.max(0, w.wrap.offsetTop + (y || 0) * w.scale - (y ? seiten.clientHeight / 3 : 8));
    }
  }
  // Seiten (neu) zeichnen; Striche bleiben in PDF-Koordinaten erhalten
  async function seitenZeichnen() {
    ED.busy = true;
    try {
      const box = document.getElementById('d-seiten'), behalten = ED.pages.map((p) => p.strokes), name = S.flow.docs[S.flow.idx].name;
      const anteil = box.scrollTop / (box.scrollHeight || 1);
      const basis = Math.min(box.clientWidth - 16, 1100) * ZOOMS[ED.zoom], dprMax = window.devicePixelRatio || 1;
      const neu = document.createDocumentFragment(), seiten = [];
      for (let p = 1; p <= ED.pdf.numPages; p++) {
        const page = await ED.pdf.getPage(p);
        const b = page.getViewport({ scale: 1 });
        const scale = basis / b.width, cssH = b.height * scale;
        const dpr = Math.max(1, Math.min(dprMax, Math.sqrt(4e6 / (basis * cssH))));
        const vp = page.getViewport({ scale: scale * dpr });
        const wrap = document.createElement('div');
        wrap.className = 'pdf-blatt'; wrap.style.width = basis + 'px'; wrap.style.height = cssH + 'px';
        const bg = document.createElement('canvas'), tinte = document.createElement('canvas');
        tinte.className = 'tinte';
        [bg, tinte].forEach((c) => { c.width = vp.width; c.height = vp.height; c.style.width = basis + 'px'; c.style.height = cssH + 'px'; });
        wrap.append(bg, tinte);
        const hl = markierungenFuer(name, p - 1).map((m) => {
          const el = document.createElement('div');
          el.className = 'markierung';
          el.style.cssText = 'left:' + m.r[0] * scale + 'px;top:' + m.r[1] * scale + 'px;width:' + (m.r[2] - m.r[0]) * scale + 'px;height:' + (m.r[3] - m.r[1]) * scale + 'px';
          wrap.insertBefore(el, tinte);
          let knopf = null;
          if (m.unterschrift) {
            knopf = document.createElement('button');
            knopf.className = 'sign-knopf'; knopf.dataset.act = 'gross-unterschreiben'; knopf.dataset.p = p - 1;
            knopf.textContent = 'Groß unterschreiben';
            knopf.style.left = (m.r[2] * scale - 4) + 'px'; knopf.style.top = (m.r[1] * scale - 6) + 'px';
            wrap.append(knopf);
          }
          return { el: el, m: m, knopf: knopf };
        });
        const bx = bg.getContext('2d');
        await page.render({ canvasContext: bx, viewport: vp }).promise;
        eintraegeZeichnen(bx, scale * dpr, eintraegeFuer(name, p - 1));
        const st = { i: p - 1, wrap: wrap, tinte: tinte, strokes: behalten[p - 1] || [], scale: scale, dpr: dpr, hl: hl };
        seiten.push(st); neu.append(wrap);
      }
      box.textContent = ''; box.append(neu);
      ED.pages = seiten;
      seiten.forEach((st) => { stiftBinden(st); neuMalen(st); });
      box.scrollTop = anteil * box.scrollHeight;
      document.getElementById('d-naechstes').hidden = !seiten.some((st) => st.hl.length);
    } finally { ED.busy = false; }
  }
  function markierungenAktualisieren(st) {
    st.hl.forEach((x) => { const f = x.m.fertig(st.strokes); x.el.classList.toggle('weg', f); if (x.knopf) x.knopf.hidden = f; });
  }
  function strich(st, a, b, w) { const t = [a, b]; t.w = w; malen(st.tinte.getContext('2d'), st.scale * st.dpr, [t]); }
  function neuMalen(st) {
    const x = st.tinte.getContext('2d');
    x.clearRect(0, 0, st.tinte.width, st.tinte.height);
    malen(x, st.scale * st.dpr, st.strokes);
    markierungenAktualisieren(st);
  }
  function stiftBinden(st) {
    const c = st.tinte, box = document.getElementById('d-seiten');
    let cur = null, last = null, del = null;
    const pt = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / st.scale, (e.clientY - r.top) / st.scale]; };
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') { last = [e.clientX, e.clientY]; return; } // Finger = blättern
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
      if (ED.radierer) { del = []; radieren(st, pt(e), del); return; }
      cur = [pt(e)]; cur.w = ED.stift; st.strokes.push(cur); ED.history.push({ i: st.i, add: cur }); strich(st, cur[0], cur[0], ED.stift);
    });
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') { if (last) { box.scrollBy(last[0] - e.clientX, last[1] - e.clientY); last = [e.clientX, e.clientY]; } return; }
      if (del) { radieren(st, pt(e), del); return; }
      if (!cur) return;
      const p = pt(e); strich(st, cur[cur.length - 1], p, cur.w); cur.push(p);
    });
    const ende = () => {
      if (del && del.length) ED.history.push({ i: st.i, del: del });
      const geaendert = !!cur || (del && del.length);
      del = null; cur = null; last = null;
      markierungenAktualisieren(st);
      if (geaendert) entwurfSpeichern();
    };
    c.addEventListener('pointerup', ende); c.addEventListener('pointercancel', ende);
  }
  // Radierer: löscht ganze Striche, die der Stift berührt (Radius ca. 10 pt)
  function abstand2(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
    let t = l ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l : 0; t = Math.max(0, Math.min(1, t));
    const x = a[0] + t * dx - p[0], y = a[1] + t * dy - p[1]; return x * x + y * y;
  }
  function radieren(st, p, del) {
    let n = 0;
    for (let k = st.strokes.length - 1; k >= 0; k--) {
      const s = st.strokes[k];
      if (s.some((q, j) => abstand2(p, s[j - 1] || q, q) < 100)) { del.push({ k: k, s: s }); st.strokes.splice(k, 1); n++; }
    }
    if (n) neuMalen(st);
  }
  function rueckgaengig() {
    const a = ED.history.pop(); if (!a) { hinweis('Nichts zum Rückgängigmachen.'); return; }
    const st = ED.pages[a.i]; if (!st) return;
    if (a.add) { const k = st.strokes.indexOf(a.add); if (k >= 0) st.strokes.splice(k, 1); }
    else if (a.adds) a.adds.forEach((s) => { const k = st.strokes.indexOf(s); if (k >= 0) st.strokes.splice(k, 1); });
    else for (let n = a.del.length - 1; n >= 0; n--) st.strokes.splice(a.del[n].k, 0, a.del[n].s);
    neuMalen(st); entwurfSpeichern();
  }
  async function zoomen(d) {
    const z = Math.max(0, Math.min(ZOOMS.length - 1, ED.zoom + d));
    if (z === ED.zoom || ED.busy || !ED.pdf) return;
    ED.zoom = z; await seitenZeichnen();
  }
  // Großes Unterschriftsfeld: Unterschrift groß zeichnen, dann passend ins Feld setzen
  const U = { striche: [], cur: null, seite: 0 };
  function unterschriftOeffnen(seite) {
    U.striche = []; U.cur = null; U.seite = seite;
    S.modal = { typ: 'unterschrift' }; zeigeModal();
    const c = document.getElementById('u-feld'), box = c.parentNode, dpr = window.devicePixelRatio || 1;
    c.width = box.clientWidth * dpr; c.height = box.clientHeight * dpr;
    const x = c.getContext('2d'); x.scale(dpr, dpr); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#14246B'; x.lineWidth = 3;
    const pt = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    c.addEventListener('pointerdown', (e) => { try { c.setPointerCapture(e.pointerId); } catch (err) { /* egal */ } U.cur = [pt(e)]; U.striche.push(U.cur); document.getElementById('u-platz').hidden = true; });
    c.addEventListener('pointermove', (e) => {
      if (!U.cur) return;
      const p = pt(e), a = U.cur[U.cur.length - 1];
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(p[0], p[1]); x.stroke(); U.cur.push(p);
    });
    const ende = () => { U.cur = null; };
    c.addEventListener('pointerup', ende); c.addEventListener('pointercancel', ende);
  }
  function unterschriftUebernehmen() {
    const pts = [].concat.apply([], U.striche);
    if (pts.length < 6) { hinweis('Bitte zuerst unterschreiben.'); return; }
    const c = pruefung(S.flow.docs[S.flow.idx].name), r = c.sign.hl || c.sign.r, st = ED.pages[U.seite];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    pts.forEach((p) => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    const bw = Math.max(x1 - x0, 1), bh = Math.max(y1 - y0, 1), rw = r[2] - r[0], rh = r[3] - r[1];
    const f = Math.min(rw * 0.9 / bw, rh * 0.85 / bh), ox = r[0] + (rw - bw * f) / 2, oy = r[1] + (rh - bh * f) / 2;
    const neu = U.striche.map((s) => { const a = s.map((p) => [ox + (p[0] - x0) * f, oy + (p[1] - y0) * f]); a.w = Math.min(ED.stift, 1.5); return a; });
    neu.forEach((s) => st.strokes.push(s));
    ED.history.push({ i: st.i, adds: neu });
    S.modal = null; zeigeModal();
    neuMalen(st); entwurfSpeichern();
    toast('Unterschrift eingesetzt.');
  }
  function naechstesFeld() {
    const box = document.getElementById('d-seiten'), offen = [];
    ED.pages.forEach((st) => st.hl.forEach((x) => { if (!x.el.classList.contains('weg')) offen.push(st.wrap.offsetTop + x.m.r[1] * st.scale); }));
    if (!offen.length) { hinweis('In diesem Dokument ist alles Markierte ausgefüllt.'); return; }
    offen.sort((a, b) => a - b);
    const ab = box.scrollTop + box.clientHeight / 3 + 4;
    const ziel = offen.find((t) => t > ab) || offen[0];
    box.scrollTo({ top: Math.max(0, ziel - box.clientHeight / 3), behavior: 'smooth' });
  }

  // ── Prüfseite ───────────────────────────────────────────────
  async function pruefenZeigen() {
    const fl = S.flow, p = fl.person, pr = probleme();
    S.probleme = pr;
    let h = kopf('Prüfen und senden', p.vor + ' ' + p.nach + ' · geb. ' + p.geb + (minderjaehrig(p) ? ' · unter 18' : '') + (p.praktikum === true ? ' · Praktikum' : ''), { hilfe: 'pruefen' }) +
      '<div class="werkzeuge"><nav class="schritte" aria-label="Fortschritt">' + schritteHtml() + '</nav><button class="knopf klein-k" data-act="angaben">Angaben ändern</button></div><main class="inhalt">';
    if (pr.length) h += '<div class="karte rot"><div class="fett">Senden noch nicht möglich – es fehlt noch:</div><div class="fehlliste">' +
      pr.map((x, k) => '<button data-act="springen" data-k="' + k + '">' + esc(x.text) + '<span class="pfeil">›</span></button>').join('') + '</div></div>';
    else h += '<div class="karte gruen"><div class="fett">Alles ausgefüllt.</div><div>Bitte noch kurz durchsehen und dann senden.</div></div>';
    fl.docs.forEach((d, i) => {
      const cs = pruefeDok(i), ok = dokOk(i), s = fl.store[i] || { strokes: [] }, mitTinte = s.strokes.filter((a) => a && a.length).length;
      h += '<div class="karte"><div class="zeile"><div class="doku-icon' + (ok ? ' ok' : '') + '">PDF</div><div class="wachsen"><div class="gross">' + (i + 1) + '. ' + esc(titel(d.name)) + '</div>' +
        '<div class="klein">' + (mitTinte ? 'Eintragungen auf ' + mitTinte + ' von ' + s.strokes.length + ' Seiten' : 'Noch keine Eintragungen') + '</div></div>' +
        pill(ok ? 'ok' : 'miss', ok ? 'vollständig' : 'fehlt etwas') + '<button class="knopf klein-k" data-act="schritt" data-i="' + i + '">Bearbeiten</button></div>' +
        (cs.length ? '<ul class="pruefpunkte">' + cs.map((c) => '<li' + (c.ok ? '' : ' class="fehlt" data-act="springen-dok" data-i="' + i + '" data-p="' + c.page + '" data-y="' + c.y + '"') + '>' + esc(c.text) + '</li>').join('') + '</ul>' : '') +
        '<div class="vorschau" id="vs-' + i + '"></div></div>';
    });
    h += '</main><div class="pruef-fuss"><button class="knopf" data-act="schritt" data-i="' + (fl.docs.length - 1) + '">Zurück</button>' +
      '<button class="dezent" data-act="neubeginnen">Neu beginnen</button>' +
      '<button class="knopf ' + (pr.length ? 'gesperrt' : 'haupt') + '" data-act="senden" id="p-senden">Alle senden</button></div>';
    $app.innerHTML = '<div class="seite">' + h + '</div>';
    window.scrollTo(0, 0);
    vorschauenLaden(fl); // läuft im Hintergrund, damit die Seite sofort bedienbar ist
  }
  async function vorschauenLaden(fl) {
    const lauf = (S.vorschauLauf = (S.vorschauLauf || 0) + 1);
    for (let i = 0; i < fl.docs.length; i++) {
      if (S.flow !== fl || fl.ansicht !== 'pruefen' || S.vorschauLauf !== lauf) return;
      try { await vorschau(i); } catch (e) { /* Vorschau ist nicht wichtig */ }
    }
  }
  async function vorschau(i) {
    const fl = S.flow, el = document.getElementById('vs-' + i);
    if (!el) return;
    const s = fl.store[i] || { strokes: [] }, d = fl.docs[i];
    const doc = await (await pdfjsLaden()).getDocument({ data: fl.bytes[d.id].slice() }).promise;
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p), b = page.getViewport({ scale: 1 });
      const sc = 150 / b.width, dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: sc * dpr }), c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height; c.style.width = '150px'; c.style.height = (b.height * sc) + 'px';
      c.dataset.act = 'springen-dok'; c.dataset.i = i; c.dataset.p = p - 1; c.dataset.y = 0;
      c.setAttribute('aria-label', titel(d.name) + ', Seite ' + p);
      el.append(c);
      const x = c.getContext('2d');
      await page.render({ canvasContext: x, viewport: vp }).promise;
      eintraegeZeichnen(x, sc * dpr, eintraegeFuer(d.name, p - 1));
      malen(x, sc * dpr, s.strokes[p - 1] || [], 1.2);
    }
  }

  // Striche (Vektor), Einträge und Vermerk ins Original-PDF schreiben – kein Bild, Text bleibt Text
  async function pdfBauen(i, vermerk) {
    const L = window.PDFLib, fl = S.flow, d = fl.docs[i], s = fl.store[i] || { strokes: [] };
    const doc = await L.PDFDocument.load(fl.bytes[d.id]), font = await doc.embedFont(L.StandardFonts.Helvetica);
    const sicher = (t) => { try { font.widthOfTextAtSize(t, 10); return t; } catch (e) { return t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\xFF]/g, '?'); } };
    doc.getPages().forEach((p, pi) => {
      const h = p.getSize().height;
      eintraegeFuer(d.name, pi).forEach((f) => {
        const t = sicher(f.text); let sz = f.size;
        while (sz > 6 && font.widthOfTextAtSize(t, sz) > f.w) sz -= 0.5;
        p.drawText(t, { x: f.x, y: h - f.y, size: sz, font: font, color: L.rgb(0, 0, 0) });
      });
      (s.strokes[pi] || []).forEach((st) => {
        const pts = st.length === 1 ? [st[0], [st[0][0] + 0.1, st[0][1]]] : st;
        const pfad = pts.map((q, k) => (k ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
        p.drawSvgPath(pfad, { x: 0, y: h, borderColor: L.rgb(0.08, 0.14, 0.42), borderWidth: st.w || 1.5, borderLineCap: L.LineCapStyle.Round });
      });
      p.drawText(sicher(vermerk + ' · Seite ' + (pi + 1) + ' von ' + doc.getPageCount()), { x: F.VERMERK.x, y: F.VERMERK.abstand, size: F.VERMERK.size, font: font, color: L.rgb(0.45, 0.45, 0.45) });
    });
    return doc.saveAsBase64();
  }

  async function allesSenden() {
    if (ED.lock) return;
    const pr = probleme();
    if (pr.length) { hinweis('Senden nicht möglich: ' + (pr.length === 1 ? '1 Punkt fehlt' : pr.length + ' Punkte fehlen') + '.'); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    ED.lock = true;
    const knopf = document.getElementById('p-senden');
    if (knopf) { knopf.disabled = true; knopf.textContent = 'Dokumente werden erstellt …'; }
    try {
      const fl = S.flow, erfasst = heute() + ' ' + uhr();
      const vorgang = fl.id.slice(-8).toUpperCase();
      const vermerk = 'Elektronisch ausgefüllt am ' + heute() + ' um ' + uhr() + ' Uhr · Vorgang ' + vorgang + ' · Unterlagen-App RK Seiersberg';
      const items = [];
      for (let i = 0; i < fl.docs.length; i++) items.push({ title: fl.docs[i].name.replace(/\.pdf$/i, ''), b64: await pdfBauen(i, vermerk) });
      const e = { id: fl.id, vorgang: vorgang, t: Date.now(), erfasst: erfasst, person: Object.assign({ minderjaehrig: minderjaehrig(fl.person) }, fl.person), items: items, versuche: 0, fehler: '' };
      await qNeu(e);
      await kvLoeschen('entwurf'); S.entwurf = null;
      if (knopf) knopf.textContent = 'Sende …';
      await senden();
      const gesendet = !S.queue.some((x) => x.id === e.id);
      fl.ansicht = 'fertig'; fl.ergebnis = { gesendet: gesendet, uhr: uhr(), n: items.length };
      wachHalten(false);
      $app.innerHTML = fertigHtml(); window.scrollTo(0, 0);
      clearTimeout(S.fertigTimer);
      S.fertigTimer = setTimeout(zuruecksetzen, gesendet ? 12000 : 20000);
    } catch (err) {
      toast('Fehler beim Erstellen der Dokumente: ' + (err.message || err)); melden('Erstellen', err);
      if (knopf) { knopf.disabled = false; knopf.textContent = 'Alle senden'; }
    } finally { ED.lock = false; }
  }
  function fertigHtml() {
    const r = S.flow.ergebnis, t = texte();
    return '<div class="anmelden">' + (r.gesendet
      ? '<div class="fertig-zeichen gruen">' + ICON.haken + '</div><h1>Gesendet</h1><div class="fertig-zeit">um ' + r.uhr + ' Uhr · ' + r.n + ' Dokumente</div>'
      : '<div class="fertig-zeichen gelb">' + ICON.uhr + '</div><h1>Gespeichert – noch nicht gesendet</h1><div class="fertig-zeit">erfasst um ' + r.uhr + ' Uhr · ' + r.n + ' Dokumente</div>' +
        '<p>Gerade ist kein Internet verfügbar. Die Unterlagen bleiben am Tablet und werden automatisch gesendet, sobald wieder Internet da ist.</p>') +
      '<p class="gross" style="font-weight:600">' + esc(t.abschluss) + '</p>' +
      '<button class="knopf haupt breit" style="max-width:24rem" data-act="fertig">Fertig – zur Startseite</button>' +
      '<div class="klein">Die App kehrt gleich von selbst zur Startseite zurück.</div></div>';
  }
  function zuruecksetzen() {
    clearTimeout(S.fertigTimer);
    S.flow = null; ED.pdf = null; ED.pages = []; ED.history = []; ED.radierer = false;
    wachHalten(false);
    S.modal = null; zeigeModal();
    history.replaceState(null, '', location.pathname + '#/start');
    render();
    if (navigator.onLine) vorlagenAktualisieren(false);
  }

  // ── Unterbrochenes Erstgespräch (Entwurf am Tablet) ─────────
  let entwurfTimer = null;
  function entwurfDaten() {
    const fl = S.flow;
    if (!fl || fl.ansicht === 'fertig') return null;
    const store = fl.store.slice();
    if (fl.ansicht === 'dokument' && ED.pages.length) store[fl.idx] = { strokes: ED.pages.map((p) => p.strokes) };
    return { id: fl.id, person: fl.person, docs: fl.docs, bytes: fl.bytes, vorbelegung: fl.vorbelegung, start: fl.start,
      idx: fl.idx, maxReached: fl.maxReached, store: store.map((x) => (x ? { strokes: stricheRaus(x.strokes) } : null)), gespeichert: Date.now() };
  }
  function entwurfSpeichern(sofort) {
    clearTimeout(entwurfTimer);
    entwurfTimer = setTimeout(() => { const d = entwurfDaten(); if (d) kvSchreiben('entwurf', d); }, sofort ? 0 : 1500);
  }
  async function entwurfPruefen() {
    const e = await kvLesen('entwurf');
    if (!e) { S.entwurf = null; return; }
    if (Date.now() - e.gespeichert > 24 * 3600000) { await kvLoeschen('entwurf'); S.entwurf = null; return; } // nach 24 Stunden automatisch weg
    S.entwurf = { person: e.person, start: e.start };
  }
  async function entwurfFortsetzen() {
    const e = await kvLesen('entwurf');
    if (!e) { S.entwurf = null; render(); return; }
    S.flow = { id: e.id, person: e.person, docs: e.docs, bytes: e.bytes, vorbelegung: e.vorbelegung, start: e.start, idx: e.idx, maxReached: e.maxReached,
      store: e.store.map((x) => (x ? { strokes: stricheRein(x.strokes), history: [] } : undefined)), ansicht: null };
    S.entwurf = null;
    history.pushState(null, '', '#/erfassung');
    wachHalten(true);
    await go(Math.min(e.idx, e.docs.length));
  }

  // ── Bildschirm wach halten ──────────────────────────────────
  let wachSperre = null;
  async function wachHalten(an) {
    try {
      if (an && 'wakeLock' in navigator && !wachSperre) {
        wachSperre = await navigator.wakeLock.request('screen');
        wachSperre.addEventListener('release', () => { wachSperre = null; });
      } else if (!an && wachSperre) { await wachSperre.release(); wachSperre = null; }
    } catch (e) { /* nicht unterstützt */ }
  }

  // ── PDF-Werkzeug (liegt in der App, funktioniert offline) ───
  let pdfjs = null;
  async function pdfjsLaden() {
    if (pdfjs) return pdfjs;
    const basis = new URL('lib/', document.baseURI).href;
    pdfjs = await import(basis + 'pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = basis + 'pdf.worker.min.mjs';
    return pdfjs;
  }

  function schriftSetzen(s) { document.documentElement.classList.remove('schrift-2', 'schrift-3'); if (s > 1) document.documentElement.classList.add('schrift-' + s); }

  function datumFormatieren(input) {
    const d = input.value.replace(/\D/g, '').slice(0, 8);
    input.value = d.length > 4 ? d.slice(0, 2) + '.' + d.slice(2, 4) + '.' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '.' + d.slice(2) : d;
  }
  function personAusFormular(f, fehlerId) {
    const vor = f.vor.value.trim(), nach = f.nach.value.trim(), geb = f.geb.value.trim(), fe = document.getElementById(fehlerId);
    if (!vor || !nach) { fe.textContent = 'Bitte Vor- und Nachnamen eingeben.'; return null; }
    if (!gueltigesDatum(geb)) { fe.textContent = 'Bitte das Geburtsdatum als TT.MM.JJJJ eingeben.'; return null; }
    const email = (f.email ? f.email.value : '').trim(), tel = (f.tel ? f.tel.value : '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fe.textContent = 'Die E-Mail-Adresse sieht nicht vollständig aus.'; return null; }
    if (tel && !/^[+0-9 ()/-]{6,}$/.test(tel)) { fe.textContent = 'Bitte bei Telefon nur Ziffern, Leerzeichen, + oder / verwenden.'; return null; }
    const pr = f.querySelector('input[name=praktikum]:checked');
    if (!pr) { fe.textContent = 'Bitte bei „Praktikum (Volontariat)?“ Ja oder Nein antippen.'; const w = f.querySelector('.wahlfeld'); if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' }); return null; }
    return { vor: vor, nach: nach, geb: geb, email: email, tel: tel, praktikum: pr.value === 'ja' };
  }

  // ── Bedienung ───────────────────────────────────────────────
  const ACT = {
    'fenster-zu': () => { S.modal = null; zeigeModal(); },
    'fenster-zu-link': () => { S.modal = null; zeigeModal(); },
    'fenster-hintergrund': (el, e) => { if (e.target === el) { S.modal = null; S.pinEingabe = ''; zeigeModal(); } },
    'frage-ja': () => { const fn = S.frageFn; S.frageFn = null; S.modal = null; zeigeModal(); if (fn) fn(); },
    hilfe: (el) => { S.modal = { typ: 'hilfe', bereich: el.dataset.bereich }; zeigeModal(); },
    'hilfe-kapitel': (el) => { S.modal = { typ: 'hilfe', bereich: S.modal.bereich, kapitel: +el.dataset.k }; zeigeModal(); $modal.querySelector('.fenster').scrollTop = 0; },
    status: () => { if (S.flow) toast('Versand: ' + statusInfo()[1]); else location.hash = '#/status'; },
    pin: (el) => pinTaste(el.dataset.t),
    'pin-vergessen': () => frage('PIN vergessen?', 'Das Tablet wird abgemeldet. Danach braucht es einen neuen Einrichtungslink. Wartende Unterlagen bleiben am Tablet und werden nach der Einrichtung gesendet.',
      'Tablet abmelden', abmelden),
    neu: () => {
      if (!S.vorlagen) { S.modal = { typ: 'hinweis', text: 'Die Dokumente sind noch nicht am Tablet. Bitte einmal mit dem Internet verbinden.' }; zeigeModal(); return; }
      if (S.entwurf) { S.modal = { typ: 'hinweis', text: 'Es gibt noch ein unterbrochenes Erstgespräch. Bitte zuerst fortsetzen oder verwerfen.' }; zeigeModal(); return; }
      location.hash = '#/neu';
    },
    einstellungen: () => { S.pinEingabe = ''; S.pinMeldung = ''; S.modal = { typ: 'pin', zweck: 'einstellungen' }; zeigeModal(); },
    'vorlagen-laden': () => { if (!navigator.onLine) { hinweis('Dafür wird Internet benötigt.'); return; } toast('Dokumente werden geladen …'); vorlagenAktualisieren(true); },
    'jetzt-senden': () => { senden(); renderStatus(); sanftRendern(); },
    verwerfen: (el) => { S.pinEingabe = ''; S.pinMeldung = ''; S.modal = { typ: 'pin', zweck: 'verwerfen', id: el.dataset.id }; zeigeModal(); },
    schrift: (el) => { const s = +el.dataset.s; speichere(LS.schrift, s); schriftSetzen(s); render(); },
    'texte-standard': () => { speichere(LS.texte, {}); toast('Standardtexte wiederhergestellt.'); render(); },
    'pin-aendern': () => { S.pinEingabe = ''; S.pinMeldung = ''; S.modal = { typ: 'pin', zweck: 'pin-alt' }; zeigeModal(); },
    abmelden: () => {
      if (S.queue.length) { S.modal = { typ: 'hinweis', text: 'Es warten noch Unterlagen auf den Versand. Bitte zuerst senden oder im Versand-Status verwerfen.' }; zeigeModal(); return; }
      frage('Tablet abmelden?', 'Die Dokumente werden vom Tablet entfernt. Danach braucht es einen neuen Einrichtungslink.', 'Abmelden', abmelden);
    },
    'entwurf-fortsetzen': () => entwurfFortsetzen(),
    'entwurf-verwerfen': () => frage('Unterbrochenes Erstgespräch verwerfen?', 'Das bisher Geschriebene wird vom Tablet gelöscht.', 'Verwerfen',
      async () => {
        const d = await kvLesen('entwurf');
        await kvLoeschen('entwurf'); S.entwurf = null; render();
        toast('Verworfen.', { knopf: 'Rückgängig', fn: async () => { if (d) { await kvSchreiben('entwurf', d); await entwurfPruefen(); render(); } } });
      }),
    // Erfassung
    angaben: () => { S.modal = { typ: 'angaben' }; zeigeModal(); },
    zoom: (el) => zoomen(+el.dataset.d),
    stift: (el) => { ED.stift = +el.dataset.w; document.querySelectorAll('[data-act="stift"]').forEach((b) => b.classList.toggle('an', b === el)); },
    radierer: (el) => { ED.radierer = !ED.radierer; el.classList.toggle('an', ED.radierer); document.getElementById('d-meldung').textContent = ED.radierer ? 'Radierer an: Striche mit dem Stift berühren.' : HILFETEXT; },
    undo: () => rueckgaengig(),
    'naechstes-feld': () => naechstesFeld(),
    'testmodus-an': () => { S.modal = { typ: 'testmodus' }; zeigeModal(); setTimeout(() => { const i = $modal.querySelector('input[name=code]'); if (i) i.focus(); }, 50); },
    'testmodus-aus': () => frage('Testmodus ausschalten?', 'Unterlagen gehen danach wieder an die Zieladresse.', 'Ausschalten', async () => {
      try {
        const r = await api('testmodus', { an: false });
        if (!r || !r.ok) throw new Error((r && (r.meldung || r.fehler)) || 'Fehler');
        S.test = false; S.testBis = 0; render(); toast('Testmodus ist aus.');
      } catch (e) { hinweis('Ausschalten nicht möglich: ' + (e.message || e)); }
    }),
    'gross-unterschreiben': (el) => unterschriftOeffnen(+el.dataset.p),
    'u-leeren': () => unterschriftOeffnen(U.seite),
    'u-uebernehmen': () => unterschriftUebernehmen(),
    weiter: () => go(S.flow.maxReached >= S.flow.docs.length ? S.flow.docs.length : S.flow.idx + 1),
    'dok-zurueck': () => { if (S.flow.idx > 0) go(S.flow.idx - 1); },
    schritt: (el) => go(+el.dataset.i),
    springen: (el) => { const x = S.probleme[+el.dataset.k]; if (x && x.angaben) { S.modal = { typ: 'angaben' }; zeigeModal(); } else if (x) go(x.i, x.page, x.y); },
    'springen-dok': (el) => go(+el.dataset.i, +el.dataset.p, +el.dataset.y),
    senden: () => allesSenden(),
    neubeginnen: () => frage('Neu beginnen?', 'Alles Ausgefüllte für diese Person wird verworfen.', 'Alles verwerfen', async () => {
      sichern();
      const d = entwurfDaten();
      await kvLoeschen('entwurf'); zuruecksetzen();
      toast('Erstgespräch verworfen.', { knopf: 'Rückgängig', fn: async () => { if (d) { await kvSchreiben('entwurf', d); await entwurfFortsetzen(); } } });
    }),
    fertig: () => zuruecksetzen()
  };

  // Doppeltipp-Schutz: kurz nach einem Tipp, der die Ansicht wechselt, löst nichts darunter aus
  const MEHRFACH_ERLAUBT = ['pin', 'undo', 'zoom', 'stift', 'hilfe-kapitel', 'u-leeren', 'fenster-hintergrund'];
  let letzterTipp = 0;
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || el.getAttribute('aria-disabled') === 'true') return;
    const fn = ACT[el.dataset.act];
    if (!fn) return;
    const jetzt = Date.now();
    if (MEHRFACH_ERLAUBT.indexOf(el.dataset.act) < 0) {
      if (jetzt - letzterTipp < 350) { e.preventDefault(); return; }
      letzterTipp = jetzt;
    }
    if (el.tagName === 'A' && el.dataset.act !== 'fenster-zu-link') e.preventDefault();
    fn(el, e);
  });
  document.addEventListener('submit', async (e) => {
    const f = e.target, art = f.dataset.form;
    if (!art) return;
    e.preventDefault();
    if (art === 'neu') {
      const p = personAusFormular(f, 'neu-fehler'); if (!p) return;
      if (!S.vorlagen) { document.getElementById('neu-fehler').textContent = 'Die Dokumente sind noch nicht am Tablet – dafür wird einmal Internet benötigt.'; return; }
      document.activeElement && document.activeElement.blur();
      try { await erfassungStarten(p); } catch (err) { toast('Fehler: ' + (err.message || err)); melden('Start', err); }
    } else if (art === 'angaben') {
      const p = personAusFormular(f, 'angaben-fehler'); if (!p) return;
      const fl = S.flow; fl.person = p; S.modal = null; zeigeModal(); entwurfSpeichern(true);
      if (fl.ansicht === 'pruefen') pruefenZeigen();
      else if (ED.pdf) { dokumentOeffnenNurText(); await seitenZeichnen(); }
      toast('Angaben geändert.');
    } else if (art === 'testmodus') {
      const fe = document.getElementById('test-fehler'), code = f.code.value;
      if (!code) { fe.textContent = 'Bitte den Admin-Code eingeben.'; return; }
      const knopf = f.querySelector('button[type=submit]'); knopf.disabled = true; fe.textContent = '';
      try {
        const r = await api('testmodus', { an: true, code: code, minuten: +(f.querySelector('input[name=minuten]:checked') || { value: 60 }).value });
        f.code.value = '';
        if (!r || !r.ok) { fe.textContent = (r && r.meldung) || 'Einschalten nicht möglich.'; knopf.disabled = false; return; }
        S.test = true; S.testBis = r.testBis; S.modal = null; zeigeModal(); render();
        toast('Testmodus ist an' + testBisText() + '.');
      } catch (e) { fe.textContent = navigator.onLine ? 'Fehler: ' + (e.message || e) : 'Dafür wird Internet benötigt.'; knopf.disabled = false; }
    } else if (art === 'texte') {
      speichere(LS.texte, { begruessung: f.begruessung.value.trim() || STANDARD_TEXTE.begruessung, abschluss: f.abschluss.value.trim() || STANDARD_TEXTE.abschluss });
      toast('Texte gespeichert.'); f.querySelector('button[type=submit]').blur(); render();
    } else if (art === 'vorbelegung') {
      speichere(LS.vorbelegung, { hauptdienststelle: f.hauptdienststelle.value.trim(), eintritt: f.eintritt.checked });
      toast('Vorbelegungen gespeichert. Sie gelten ab dem nächsten Erstgespräch.'); render();
    }
  });
  function dokumentOeffnenNurText() {
    const fl = S.flow, d = fl.docs[fl.idx];
    document.getElementById('d-unter').textContent = 'Dokument ' + (fl.idx + 1) + ' von ' + fl.docs.length + ' · ' + fl.person.vor + ' ' + fl.person.nach;
    const hw = F.HINWEISE.find((x) => x[0].test(d.name));
    let hinweis = hw ? hw[1] : '';
    if (minderjaehrig(fl.person) && F.VORBELEGUNG.re.test(d.name)) hinweis += (hinweis ? ' ' : '') + F.HINWEIS_MINDERJAEHRIG;
    const hb = document.getElementById('d-hinweis'); hb.hidden = !hinweis; hb.innerHTML = hinweis;
  }
  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-datum]')) {
      datumFormatieren(e.target);
      const hw = document.getElementById('neu-hinweis');
      if (hw) hw.innerHTML = gueltigesDatum(e.target.value) && alter(e.target.value) < 18
        ? '<div class="hinweis-box">Unter 18: Im Personaldatenblatt ist zusätzlich die <b>Kontaktperson</b> auszufüllen.</div>' : '';
    }
  });
  // Sichtbares Antippen (wie in der Volo-App)
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('button, a, .kachel');
    if (!el || el.disabled || el.classList.contains('ueberlagerung')) return;
    el.classList.add('gedrueckt');
    const weg = () => setTimeout(() => el.classList.remove('gedrueckt'), 140);
    el.addEventListener('pointerup', weg, { once: true });
    el.addEventListener('pointercancel', weg, { once: true });
    el.addEventListener('pointerleave', weg, { once: true });
    setTimeout(() => el.classList.remove('gedrueckt'), 700);
  }, { passive: true });

  // Schutz vor versehentlichem Verlassen während eines Erstgesprächs
  window.addEventListener('hashchange', () => {
    if (S.flow) {
      if (S.flow.ansicht === 'fertig') { zuruecksetzen(); return; }
      if (location.hash !== '#/erfassung') { history.pushState(null, '', '#/erfassung'); hinweis('Zum Verlassen bitte zuerst senden oder auf der Prüfseite „Neu beginnen“.'); }
      return;
    }
    if (S.modal && S.modal.typ !== 'pin') { S.modal = null; zeigeModal(); }
    render(); window.scrollTo(0, 0);
  });
  window.addEventListener('beforeunload', (e) => {
    if ((S.flow && S.flow.ansicht !== 'fertig') || S.queue.length) { e.preventDefault(); e.returnValue = ''; return ''; }
  });
  window.addEventListener('online', () => { renderStatus(); senden(); vorlagenAktualisieren(false); sanftRendern(); });
  window.addEventListener('offline', () => { renderStatus(); sanftRendern(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (S.flow) entwurfSpeichern(true); return; }
    if (S.flow && S.flow.ansicht !== 'fertig') wachHalten(true);
    if (S.queue.length) senden();
  });

  // ── Start ───────────────────────────────────────────────────
  async function start() {
    schriftSetzen(lade(LS.schrift, 1));
    S.auth = lade(LS.auth, null);
    const m = location.hash.match(/einrichtung=([a-z0-9]+)/i);
    if (m && !S.auth) S.einrichtung = m[1];
    else if (m && S.auth) { history.replaceState(null, '', location.pathname + '#/start'); setTimeout(() => toast('Dieses Tablet ist schon eingerichtet.'), 300); }
    db = await idbOeffnen();
    await qLaden();
    S.vorlagen = (await kvLesen('vorlagen')) || null;
    if (S.auth) await entwurfPruefen();
    if (S.auth && location.hash.indexOf('#/erfassung') === 0) history.replaceState(null, '', location.pathname + '#/start');
    render();
    if (S.auth) {
      const v = lade(LS.version, '');
      if (v !== APP_VERSION) { speichere(LS.version, APP_VERSION); if (v) { S.modal = { typ: 'neu' }; zeigeModal(); } }
      vorlagenAktualisieren(false);
      if (S.queue.length) senden();
    }
    setInterval(() => { if (S.queue.length && !S.sendet) senden(); }, 30000);
    setInterval(() => { if (!S.flow) vorlagenAktualisieren(false); }, 30 * 60000);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  start();
})();
