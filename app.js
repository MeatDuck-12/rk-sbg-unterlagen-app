/* Unterlagen-App RK Seiersberg – App-Kern
 * Aufbau und Gestaltung wie die Volo-App. Keine Personendaten im Code oder auf GitHub:
 * Vorlagen und Versand laufen über die Schnittstelle (config.js), ausgefüllte Unterlagen bleiben bis zum Senden am Tablet.
 */
(function () {
  'use strict';

  const APP_VERSION = '2.12.1';
  const VERSIONEN = [
    { v: '2.12.1', datum: '16.12.2026', punkte: [
      'Angaben: Adresse, Beruf und die Fragen zum Steckbrief sehen jetzt aus wie alle anderen Felder – ohne gelben Rahmen.'] },
    { v: '2.12.0', datum: '16.12.2026', punkte: [
      'Der Steckbrief ist jetzt immer dabei, nicht mehr nur im Testmodus: Bei den Angaben werden PLZ, Ort, Straße, Hausnummer und Beruf getippt und gedruckt ins Personaldatenblatt eingetragen.',
      'Neue Frage bei den Angaben: „Darf ein Steckbrief mit Foto in die WhatsApp-Gruppe der Ortsstelle?“ – bei Ja schickt ihn die Freiwilligenkoordination nach der Aufnahme in die Gruppe.',
      'Personaldatenblatt: Das Eintrittsdatum bleibt leer. Es trägt der Bezirk ein – nicht wir und nicht die neue Person.',
      'Neue Dateinamen der Fotos in der Mail: „Foto_Nachname-Vorname.jpg“ (Ausweisfoto 600 × 800) und „Foto-HQ_Nachname-Vorname.jpg“ (volle Qualität).'] },
    { v: '2.11.0', datum: '14.12.2026', punkte: [
      'Nur im Testmodus: Der Steckbrief ist jetzt ein „echtes“ PDF mit Text statt eines Bildes – gestochen scharf, kleiner und schneller erstellt. Klappt das einmal nicht, entsteht er wie bisher als Bild.',
      'Der Steckbrief geht weiter als Mail an den Betreuer. Zusätzlich bekommt ihn die FWKO-App: Dort schickt ihn die Freiwilligenkoordination nach der Aufnahme in die WhatsApp-Gruppe.'] },
    { v: '2.10.0', datum: '14.12.2026', punkte: [
      'Versand-Status: neue Zeile „An die FWKO-App“. Sie zeigt, ob alle Personen in der FWKO-App der Freiwilligenkoordination angekommen sind – oder wie viele noch warten und seit wann (ohne Namen).',
      'Wartet etwas, gibt es den Knopf „Jetzt nochmal versuchen“. Danach ist er eine Minute grau.',
      'Hängt eine Meldung länger als einen Tag, erscheint auf der Startseite ein gelber Hinweis und die Kachel „Versand-Status“ bekommt ein „!“.',
      'Für Betreuer: Wartende Meldungen werden nicht mehr nach 7 Tagen gelöscht. Der Betreuer bekommt eine Mail nach 3 Fehlversuchen, nach 1 Tag, nach 3 Tagen und dann wöchentlich – und eine, sobald wieder alles zugestellt ist.'] },
    { v: '2.9.0', datum: '14.12.2026', punkte: [
      'Zwei Fotos in der Mail: ein Ausweisfoto mit 600 × 800 Pixeln (für Ausweis und Portal) und das Foto in voller Qualität.',
      'Dateinamen ohne Umlaute und Leerzeichen, z. B. „Mueller-Anna-Lena_Ausweis.jpg“.',
      'Kamera: Der Umriss ist kleiner – bitte etwas weiter weg fotografieren, damit Kopf und Oberkörper bis zur Brust zu sehen sind.',
      'Nur im Testmodus: Der Steckbrief ist jetzt doppelt so scharf (300 dpi) und lässt sich gut ausdrucken.'] },
    { v: '2.8.1', datum: '13.12.2026', punkte: [
      'Schneller fertig: Nach „Jetzt senden“ und dem Foto („Passt“) ist die App sofort wieder auf der Startseite – wie bei „Speichern – nächste Person“.',
      'Unterlagen und Foto gehen im Hintergrund hinaus. Ob alles angekommen ist, zeigt der Versand-Status.',
      'Der Text nach dem Senden (Einstellungen → Texte) erscheint jetzt kurz als Meldung auf der Startseite.'] },
    { v: '2.8.0', datum: '12.12.2026', punkte: [
      'Die Unterlagen gehen wie bisher per Mail hinaus. Danach meldet die App jede Person an die neue FWKO-App der Freiwilligenkoordination (bisher nur Praktikanten an die Volo-App).',
      'Das Foto erscheint dort als kleines Profilbild – das Tablet macht dafür selbst eine verkleinerte Kopie.',
      'Für dich am Tablet ändert sich nichts.'] },
    { v: '2.7.1', datum: '12.12.2026', punkte: [
      'Fotos in deutlich besserer Qualität: Die App macht jetzt ein echtes Foto mit der vollen Auflösung der Tablet-Kamera statt eines Standbilds aus der Vorschau.',
      'Das Porträt wird mit bis zu 1800 × 2400 Pixeln gespeichert (vorher höchstens 1200 × 1600) und kaum noch komprimiert – scharf genug für Ausweis und Web.',
      'Nach dem Auslösen kurz ruhig halten: Unter dem Bild steht „Foto wird gemacht …“, bis es fertig ist.'] },
    { v: '2.7.0', datum: '07.12.2026', punkte: [
      'Personaldatenblatt: Bei Status, Funktion und Ausweis-Art darf nur ein Kästchen angekreuzt sein. Sind es mehrere, bleibt das Feld rot und der Balken sagt „Nur ein Kästchen ankreuzen“.',
      'Nur im Testmodus: Der Beruf wird jetzt gedruckt ins Personaldatenblatt eingetragen.',
      '„Nächstes Feld“ springt jetzt auch in Zeilen mit mehreren Feldern (z. B. Krankenkasse, SV-Nr., Geburtsort) zuverlässig weiter.',
      'Nur im Testmodus: Bei Praktikum und Steckbrief neue Auswahl „Im Steckbrief als“ – Volontär oder Volontärin.',
      'Steckbrief: überarbeitete Texte – „als Volontär“ bzw. „als Volontärin“ oder „im Team“, neue Sätze in der Mitte und zum Schluss. Die Zeile „Einstieg“ bei den Eckdaten entfällt.'] },
    { v: '2.6', datum: '04.12.2026', punkte: [
      'Nur im Testmodus: Bei den Angaben werden zusätzlich PLZ, Ort, Straße, Hausnummer und Beruf abgefragt. Die Adresse wird gedruckt ins Personaldatenblatt eingetragen.',
      'Nur im Testmodus: Steckbrief für das Team. Mit Zustimmung der Person entsteht aus Name, Alter, Beruf, Wohnort und Foto ein freundlicher Steckbrief im Rotkreuz-Design.',
      'Der Steckbrief geht als eigene Mail hinaus, getrennt von den Unterlagen. Hobbys und „Darum bin ich dabei“ sind freiwillig.'] },
    { v: '2.5', datum: '04.12.2026', punkte: [
      'E-Mail und Telefon sind jetzt Pflichtfelder bei den Angaben zur Person.',
      'Neu: Porträtfoto zu den Unterlagen. Gesendet wird erst mit Foto – Unterlagen und Foto gemeinsam in einer Mail.',
      'Nach „Jetzt senden“ folgt der Schritt „Foto“: gleich fotografieren oder „Später – Person wartet“.',
      'Startseite: gelber Hinweis, bei wie vielen Personen das Foto noch fehlt, und neue Kachel „Fotos“.',
      'Kamera mit gestricheltem Umriss für Kopf und Schultern, danach „Nochmal“ oder „Passt“. Das Foto wird automatisch im Hochformat zugeschnitten.',
      'Ist die Person schon weg: „Ohne Foto senden“ in der Fotoliste. Die Mail vermerkt dann, dass das Foto fehlt.'] },
    { v: '2.4', datum: '04.12.2026', punkte: [
      'Neuer Knopf „Speichern – nächste Person“ auf der Prüfseite: sofort zurück zur Startseite, die Unterlagen gehen im Hintergrund hinaus – jede Person als eigene Mail.',
      'Weiter geht es erst, wenn im Dokument alles ausgefüllt ist. Dann wird der Hinweisbalken grün: „Alles ausgefüllt“.',
      '„Nächstes Feld“ zeigt, wie viele Stellen noch offen sind, und markiert die nächste gelb mit Namen.',
      'Radierer und Rückgängig sind nach oben zur Strichstärke gewandert.',
      'Vergrößern und verkleinern jetzt auch mit zwei Fingern – wie am Handy.',
      'Telefon wie in der Volo-App: Land mit Flagge wählen, die Nummer wird beim Tippen gruppiert.',
      'Praktikum: „Ja“ wird grün mit Haken, „Nein“ rot mit Kreuz angezeigt.',
      'Testmodus: gelbes Band oben auf allen Seiten, solange er läuft.',
      'Die PDFs sehen normal ausgefüllt aus: kein Vermerk mehr unten auf den Seiten. Vorgang und Zeitpunkt stehen unsichtbar in den Dokumenteigenschaften.'] },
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
      ['Neues Erstgespräch', 'Auf der Startseite „Neues Erstgespräch“ antippen, Vorname, Nachname, Geburtsdatum, Adresse, Beruf, E-Mail und Telefon eingeben (alles Pflicht), bei „Praktikum (Volontariat)?“ und beim Steckbrief Ja oder Nein antippen und „Starten“ tippen. Adresse, Beruf, E-Mail und Telefon stehen dann gut lesbar im Personaldatenblatt. Beim Telefon zuerst das Land (Flagge) wählen, die Nummer wird beim Tippen automatisch gruppiert.'],
      ['Praktikum', 'Nach dem Senden meldet die App jede Person an die FWKO-App der Freiwilligenkoordination (Name, Telefon, E-Mail, Datum und ein kleines Profilbild). Bei „Ja“ erscheint sie zusätzlich in der Volo-App als Interessent.'],
      ['Dokumente ausfüllen', 'Die Dokumente kommen nacheinander. Oben steht kurz, was im jeweiligen Dokument zu tun ist. Ist alles ausgefüllt, wird der Balken grün und mit „Weiter“ geht es zum nächsten. Vorher lässt sich nicht weiterblättern.'],
      ['Prüfen und senden', 'Nach dem letzten Dokument kommt die Prüfseite. Nach „Jetzt senden“ folgt noch das Foto. Nach „Passt“ ist die App sofort wieder auf der Startseite, Unterlagen und Foto gehen im Hintergrund hinaus.'],
      ['Mehrere Personen hintereinander', '„Speichern – nächste Person“ auf der Prüfseite: Die App ist sofort wieder bereit. Die Unterlagen warten am Tablet auf das Foto und gehen danach im Hintergrund hinaus – jede Person als eigene Mail. Auf der Startseite steht, bei wie vielen Personen das Foto noch fehlt.'],
      ['Nächste Person', 'Nach dem Senden oder Speichern ist die App wieder leer und bereit für die nächste Person.']]],
    ['Schreiben', [
      ['Stift und Finger', 'Mit dem Stift wird geschrieben, mit dem Finger geblättert.'],
      ['Strichstärke', 'Oben zwischen Dünn, Mittel und Dick wählen.'],
      ['Radierer', 'Oben neben der Strichstärke: „Radierer“ antippen und mit dem Stift über einen Strich fahren – der ganze Strich verschwindet. Nochmal antippen zum Weiterschreiben.'],
      ['Rückgängig', 'Oben neben dem Radierer. Nimmt den letzten Schritt zurück, auch mehrmals hintereinander und auch beim Radieren.'],
      ['Größer und kleiner', 'Mit zwei Fingern auseinander- oder zusammenziehen, wie am Handy. Oder mit + und − oben.'],
      ['Groß unterschreiben', 'Beim Unterschriftsfeld „Groß unterschreiben“ antippen, im großen Feld unterschreiben und „Übernehmen“ tippen. Die Unterschrift wird passend verkleinert eingesetzt. Mit „Rückgängig“ lässt sie sich wieder entfernen.']]],
    ['Markierungen', [
      ['Rot markierte Stellen', 'Rot umrandete Felder, Kästchen und Unterschriftsfelder müssen ausgefüllt werden. Die Markierung verschwindet, sobald dort etwas steht.'],
      ['Nur ein Kästchen', 'Bei Status, Funktion und Ausweis-Art im Personaldatenblatt darf nur ein Kästchen angekreuzt sein. Sind es mehrere, bleibt das Feld rot und der Balken sagt „Nur ein Kästchen ankreuzen“. Das falsche Kreuz mit dem Radierer entfernen.'],
      ['Nächstes Feld', 'Der Knopf im Hinweisbalken zeigt, wie viele Stellen noch offen sind. Antippen springt zur nächsten; sie wird gelb markiert und ihr Name steht im Balken.'],
      ['Alles ausgefüllt', 'Ist im Dokument alles erledigt, wird der Hinweisbalken grün. Erst dann geht „Weiter“.'],
      ['Automatische Einträge', 'Name, Geburtsdatum, Adresse, Beruf, Telefon, E-Mail, Ort und Datum sowie die Hauptdienststelle trägt die App selbst ein.'],
      ['Eintrittsdatum', 'Bleibt im Personaldatenblatt leer – das trägt der Bezirk ein. Bitte nichts hineinschreiben.'],
      ['Unter 18', 'Bei Personen unter 18 Jahren ist im Personaldatenblatt auch die Kontaktperson auszufüllen.']]],
    ['Korrigieren', [
      ['Zurück', 'Mit „Zurück“ oder den Nummern oben zu jedem bereits geöffneten Dokument wechseln. Das Geschriebene bleibt erhalten. Grün heißt vollständig, rot umrandet heißt, es fehlt noch etwas.'],
      ['Name oder Geburtsdatum falsch', '„Angaben“ antippen und korrigieren. Die Dokumente werden sofort angepasst.'],
      ['Neu beginnen', 'Auf der Prüfseite verwirft „Neu beginnen“ alles, z. B. bei einem falschen Start. Beim Ausfüllen geht das über „Angaben“ → „Erstgespräch abbrechen“. Danach bleiben ein paar Sekunden für „Rückgängig“.'],
      ['App versehentlich geschlossen', 'Beim nächsten Öffnen erscheint auf der Startseite „Fortsetzen“. Das bisher Geschriebene ist noch da.']]],
    ['Prüfen und Senden', [
      ['Was fehlt', 'Fehlt noch etwas, steht es rot auf der Prüfseite. Antippen springt direkt zur Stelle.'],
      ['Senden', '„Jetzt senden“ und „Speichern – nächste Person“ gehen erst, wenn nichts mehr fehlt. Nach „Jetzt senden“ und dem Foto geht es sofort zurück zur Startseite, gesendet wird im Hintergrund. Was noch wartet und was schon gesendet ist, zeigt der Versand-Status.'],
      ['Speichern – nächste Person', 'Die Unterlagen werden fertig erstellt und am Tablet gespeichert, die App ist sofort frei. Sobald das Foto gemacht ist, wird im Hintergrund gesendet, jede Person als eigene Mail.'],
      ['Senden klappt nicht', 'Nichts geht verloren: Die Unterlagen bleiben am Tablet gespeichert und werden automatisch gesendet, sobald es wieder geht.']]],
    ['Fotos', [
      ['Warum ein Foto', 'Zu den Unterlagen gehört ein Porträtfoto im Hochformat. Gesendet wird erst, wenn das Foto da ist – Unterlagen und Foto gemeinsam in einer Mail. In der Mail kommt das Foto zweimal: „Foto_Nachname-Vorname“ als Ausweisfoto (600 × 800 Pixel, für Ausweis und Portal) und „Foto-HQ_Nachname-Vorname“ in voller Qualität.'],
      ['Nach „Jetzt senden“', 'Es folgt gleich der Schritt „Foto“: „Foto jetzt machen“ oder „Später – Person wartet“. Nach „Passt“ ist die App sofort wieder frei, Unterlagen und Foto gehen im Hintergrund hinaus.'],
      ['Nach „Speichern – nächste Person“', 'Die Person wartet auf ihr Foto. Auf der Startseite erscheint ein gelber Hinweis, bei wie vielen Personen das Foto noch fehlt.'],
      ['Fotos machen', 'Auf der Startseite „Fotos machen“ oder die Kachel „Fotos“ antippen und die Person in der Liste antippen. Die Kamera öffnet sich.'],
      ['Richtig fotografieren', 'Etwas Abstand halten: Kopf ins gestrichelte Oval, Schultern auf die Linie darunter – so ist die Person vom Kopf bis zur Brust zu sehen. Gut ausgeleuchtet, ruhiger Hintergrund, Blick in die Kamera. Dann den weißen runden Auslöser antippen und das Tablet ruhig halten, solange „Foto wird gemacht …“ steht – das Foto wird in voller Auflösung der Kamera aufgenommen.'],
      ['Nochmal oder Passt', 'Danach erscheint das Foto. „Nochmal“ macht ein neues, „Passt“ übernimmt es. Die Unterlagen gehen dann mit dem Foto hinaus.'],
      ['Kamera wechseln', 'Der Knopf rechts neben dem Auslöser wechselt zwischen hinterer und vorderer Kamera. Die hintere Kamera macht meist die schärferen Fotos.'],
      ['Ohne Foto senden', 'Ist die Person schon gegangen: in der Fotoliste „Ohne Foto senden“. In der Mail steht dann „Foto fehlt – bitte nachreichen“.'],
      ['Kamera geht nicht', 'In Chrome oben links neben der Adresse auf das Symbol tippen → Berechtigungen → Kamera erlauben. Sonst „Mit Kamera-App fotografieren“ verwenden.']]],
    ['Steckbrief', [
      ['Was ist das', 'Aus Name, Alter, Beruf, Wohnort und Foto entsteht ein freundlicher Steckbrief im Rotkreuz-Design, um neue Kolleginnen und Kollegen in der WhatsApp-Gruppe der Ortsstelle vorzustellen.'],
      ['Adresse und Beruf', 'Bei den Angaben werden PLZ, Ort, Straße, Hausnummer und Beruf getippt. Adresse und Beruf werden gedruckt ins Personaldatenblatt eingetragen – dort muss sie niemand mehr von Hand schreiben. Auf den Steckbrief kommen nur Beruf und Ort.'],
      ['Zustimmung', 'Die Person entscheidet mit Ja oder Nein, ob ein Steckbrief mit Foto in die WhatsApp-Gruppe der Ortsstelle darf. Bei Nein entsteht kein Steckbrief.'],
      ['Volontär oder Volontärin', 'Bei Praktikum Ja und Steckbrief Ja erscheint „Im Steckbrief als“: Volontär oder Volontärin antippen. So steht es dann im Steckbrief.'],
      ['Freiwillig', 'Hobbys und „Darum bin ich dabei“ sind freiwillig. Bleiben sie leer, fällt der Abschnitt im Steckbrief weg.'],
      ['Versand', 'Der Steckbrief geht als eigene Mail an den Betreuer, sobald das Foto gemacht ist – getrennt von den Unterlagen. Bei „Ohne Foto senden“ kommt er ohne Foto. Er ist ein PDF mit echtem Text, scharf genug zum Ausdrucken.'],
      ['In die WhatsApp-Gruppe', 'Zusätzlich bekommt die FWKO-App den Steckbrief. Die Freiwilligenkoordination schickt ihn nach der Aufnahme in die WhatsApp-Community in die Gruppe. Danach wird die Kopie dort gelöscht.']]],
    ['Ohne Internet', [
      ['Weiterarbeiten', 'Ohne Internet kann ganz normal ausgefüllt werden. Oben im Kopf steht dann „offline“.'],
      ['Automatisch senden', 'Fertige Unterlagen warten am Tablet und gehen automatisch hinaus, sobald wieder Internet da ist.'],
      ['Versand-Status', 'Auf der Startseite zeigt „Versand-Status“, was noch wartet und was heute gesendet wurde. Dort lässt sich der Versand auch selbst anstoßen.'],
      ['An die FWKO-App', 'Im Versand-Status zeigt die Zeile „An die FWKO-App“, ob alle Personen auch in der App der Freiwilligenkoordination angekommen sind. Grün: alles zugestellt. Gelb: so viele warten noch, und seit wann – es wird jede Stunde von selbst wiederholt. Mit „Jetzt nochmal versuchen“ geht es sofort; danach ist der Knopf eine Minute grau. Die Unterlagen-Mails sind davon nie betroffen.'],
      ['Hinweis auf der Startseite', 'Hängt eine Meldung an die FWKO-App länger als einen Tag, erscheint auf der Startseite ein gelber Hinweis und die Kachel „Versand-Status“ zeigt ein „!“. Dann bitte dem Betreuer Bescheid geben.']]],
    ['Für Betreuer', [
      ['Einstellungen', 'Nur mit der Betreuer-PIN: Schriftgröße, Texte, Vorbelegungen, Dokumente neu laden, PIN ändern und Tablet abmelden.'],
      ['Testmodus', 'Einstellungen → Versand und Testmodus: Einschalten nur mit dem Admin-Code, für 30 Minuten bis 4 Stunden. Solange er läuft, steht oben auf jeder Seite ein gelbes Band. Im Testmodus gehen alle Unterlagen nur an die Betreuer-Adresse. Bei „Praktikum: Ja“ landet die Person in der Volo-App als gelb markierter Testeintrag – dort nach dem Test mit „Testeintrag löschen“ entfernen. Danach schaltet er sich selbst aus; ausschalten geht jederzeit.'],
      ['FWKO-App', 'Klappt die Meldung an die FWKO-App einmal nicht (z. B. kein Internet), versucht es die Schnittstelle stündlich wieder – so lange, bis es klappt. Gelöscht wird nichts. Der Betreuer bekommt eine Mail (ohne Namen) nach drei Fehlversuchen, nach 1 Tag, nach 3 Tagen und danach wöchentlich, und eine kurze Mail, sobald wieder alles zugestellt ist. Den Stand zeigt der Versand-Status. Die Unterlagen-Mail ist davon nie betroffen.'],
      ['Statistik und Versandprotokoll', 'In den Einstellungen: Erstgespräche je Monat und alle Sendungen der letzten 30 Tage mit Datum, Uhrzeit und Vorgangsnummer – ohne Namen.'],
      ['Vorgangsnummer', 'Steht in der Mail und unsichtbar in den Dokumenteigenschaften jedes PDFs (im PDF-Programm unter „Eigenschaften“). In der Mail stehen außerdem Prüfnummern, mit denen sich nachweisen lässt, dass ein PDF nicht verändert wurde.'],
      ['Wartende Unterlagen verwerfen', 'Im Versand-Status mit „Verwerfen“ – nur mit Betreuer-PIN, kann nicht rückgängig gemacht werden.'],
      ['App installieren', 'In Chrome: Menü ⋮ → „App installieren“. Danach startet die App wie jede andere vom Startbildschirm, im Vollbild.'],
      ['PIN vergessen', 'Nach drei falschen Versuchen kann das Tablet abgemeldet und mit einem neuen Einrichtungslink wieder eingerichtet werden. Wartende Unterlagen bleiben dabei erhalten.']]]
  ];
  const HILFE_KAPITEL = { start: 'Ablauf', neu: 'Ablauf', dokument: 'Schreiben', pruefen: 'Prüfen und Senden', fertig: 'Prüfen und Senden',
    status: 'Ohne Internet', einstellungen: 'Für Betreuer', anleitung: 'Ablauf', versionen: 'Für Betreuer', fotos: 'Fotos', foto: 'Fotos', kamera: 'Fotos' };

  const F = window.FORMULARE;
  const CFG = window.UNTERLAGEN_CONFIG || {};
  const LS = { auth: 'unt.auth', schrift: 'unt.schrift', version: 'unt.version', texte: 'unt.texte', vorbelegung: 'unt.vorbelegung', statistik: 'unt.statistik', fwko: 'unt.fwko' };
  const STANDARD_TEXTE = {
    begruessung: 'Willkommen beim Roten Kreuz! Hier füllst du gemeinsam mit uns die Unterlagen für deinen Start aus.',
    abschluss: 'Danke – und herzlich willkommen im Team!'
  };
  // Seit 2.12.0 ohne Eintrittsdatum: das trägt der Bezirk ein (bleibt leer)
  const STANDARD_VORBELEGUNG = { hauptdienststelle: 'Seiersberg' };
  const ZOOM_MIN = 1, ZOOM_MAX = 3, ZOOM_STUFEN = [1, 1.5, 2, 3];
  const HILFETEXT = 'Stift: schreiben · Finger: blättern · zwei Finger: zoomen';

  const ICON = {
    zurueck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    dokument: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    senden: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
    zahnrad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    haken: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    radierer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 20H8.5l-4.2-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.4 5.4a1 1 0 0 1 0 1.4L12 20"/><path d="M18 13.3L11.7 7"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    speichern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M8 3v5h7V3"/><circle cx="12" cy="15" r="2.5"/></svg>',
    uhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    kamera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    wechseln: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><path d="M9 13.5a3 3 0 0 1 5.2-2"/><path d="M15 13.5a3 3 0 0 1-5.2 2"/><path d="M14.5 9.5v2h-2M9.5 17.5v-2h2"/></svg>',
    kreuz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    warnung: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    wolke: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.5A4 4 0 0 1 17 18z"/></svg>',
    nochmal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>'
  };

  const $app = document.getElementById('app');
  const $modal = document.getElementById('modal');
  const S = {
    auth: null, einrichtung: null, pinEingabe: '', pinErst: null, pinFehler: 0, pinMeldung: '', einrichten: false,
    vorlagen: null, vorlagenLaedt: false, test: false, gesperrt: false,
    queue: [], gesendet: [], sendet: false, sendFehler: '',
    modal: null, flow: null, entwurf: null, entsperrtBis: 0, probleme: [],
    // Seit 2.10: Stand der Meldungen an die FWKO-App (von der Schnittstelle, ohne Namen)
    fwko: null, fwkoAlt: false, fwkoLaeuft: false, fwkoErg: '', fwkoAbruf: 0, fwkoWiederAb: 0, fwkoTimer: null
  };
  // Zustand der Dokument-Ansicht
  const ED = { pdf: null, pages: [], history: [], zoom: 1, busy: false, lock: false, radierer: false, stift: 1.5 };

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
  // ── Telefonnummern wie in der Volo-App: Flagge + Vorwahl, Nummer je Land gruppiert ──
  const LAENDER = [['AT', 'Österreich', '43', '664 123 45 67'], ['DE', 'Deutschland', '49', '151 2345 6789'], ['CH', 'Schweiz', '41', '79 123 45 67'], ['IT', 'Italien', '39', '333 123 4567'],
    ['SI', 'Slowenien', '386', '31 123 456'], ['HR', 'Kroatien', '385', '91 123 4567'], ['HU', 'Ungarn', '36', '30 123 4567'], ['SK', 'Slowakei', '421', '901 123 456'], ['CZ', 'Tschechien', '420', '601 123 456']];
  function flagge(k) { return k === 'XX' ? '🌐' : String.fromCodePoint.apply(null, k.split('').map((c) => 0x1F1E6 + c.charCodeAt(0) - 65)); }
  function gruppiert(d, teile) { const o = []; let i = 0; teile.forEach((n) => { if (i < d.length) { o.push(d.slice(i, i + n)); i += n; } }); if (i < d.length) o.push(d.slice(i)); return o.join(' '); }
  function telGruppen(k, d) {
    if (k === 'AT') { const v = d.charAt(0) === '1' ? 1 : /^(6[5-9]\d|316|512|662|732|463)/.test(d) ? 3 : 4; const r = d.slice(v); return (d.slice(0, v) + ' ' + (r.length === 7 ? gruppiert(r, [3, 2, 2]) : gruppiert(r, [3, 3, 3]))).trim(); }
    if (k === 'DE') { const v = /^1[5-7]/.test(d) ? 3 : /^(30|40|69|89)/.test(d) ? 2 : 4; return (d.slice(0, v) + ' ' + gruppiert(d.slice(v), [4, 4])).trim(); }
    if (k === 'CH') return gruppiert(d, [2, 3, 2, 2]);
    if (k === 'IT') return gruppiert(d, [3, 3, 4]);
    if (k === 'SI') return gruppiert(d, [2, 3, 3]);
    if (k === 'HR' || k === 'HU') return gruppiert(d, [2, 3, 4]);
    if (k === 'XX') return gruppiert(d, [3, 3, 3, 3]);
    return gruppiert(d, [3, 3, 3]);
  }
  function telNational(k, eingabe) { let d = String(eingabe || '').replace(/[^0-9]/g, ''); if (k !== 'IT' && k !== 'XX') d = d.replace(/^0+/, ''); return d; }
  function telZerlegen(t) {
    const z = String(t || '').trim().replace(/[^0-9+]/g, '').replace(/^00/, '+');
    if (!z) return { land: 'AT', nr: '' };
    if (z.charAt(0) === '+') {
      const d = z.slice(1);
      const l = LAENDER.filter((x) => d.indexOf(x[2]) === 0).sort((a, b) => b[2].length - a[2].length)[0];
      if (!l) return { land: 'XX', nr: '+' + d };
      return { land: l[0], nr: telGruppen(l[0], telNational(l[0], d.slice(l[2].length))) };
    }
    return { land: 'AT', nr: telGruppen('AT', telNational('AT', z)) };
  }
  // Ergebnis: { ok, wert, fehler }
  function telFormat(land, eingabe) {
    const roh = String(eingabe || '').trim();
    if (!roh) return { ok: true, wert: '' };
    if (/^(\+|00)/.test(roh.replace(/\s/g, ''))) { const t = telZerlegen(roh); if (t.land !== 'XX') { land = t.land; eingabe = t.nr; } else { const d = roh.replace(/[^0-9]/g, '').replace(/^00/, ''); return d.length >= 7 && d.length <= 15 ? { ok: true, wert: '+' + roh.replace(/^\s*(\+|00)\s*/, '').replace(/[^0-9 ]/g, '').replace(/\s+/g, ' ').trim() } : { ok: false, fehler: 'Telefonnummer ungültig – bitte prüfen.' }; } }
    if (land === 'XX') return { ok: false, fehler: 'Bei „Anderes Land“ bitte die Nummer mit + und Ländervorwahl eingeben.' };
    const l = LAENDER.find((x) => x[0] === land) || LAENDER[0];
    const d = telNational(l[0], eingabe);
    if (d.length < 5 || d.length > 13) return { ok: false, fehler: 'Telefonnummer ungültig – bitte prüfen (zu ' + (d.length < 5 ? 'kurz' : 'lang') + ').' };
    return { ok: true, wert: '+' + l[2] + ' ' + telGruppen(l[0], d) };
  }
  function telLandKnopf(k) { const l = LAENDER.find((x) => x[0] === k); return '<span class="tel-flagge" aria-hidden="true">' + flagge(k) + '</span><span class="tel-vw">' + (l ? '+' + l[2] : '+…') + '</span><span class="tel-pfeil" aria-hidden="true">▾</span>'; }
  function telVorschau(land, nr) { if (!String(nr || '').trim()) return ''; const r = telFormat(land, nr); return r.ok ? 'Wird eingetragen als ' + r.wert : r.fehler; }
  function telefonFeld(wert, beschriftung) {
    const t = telZerlegen(wert), l = LAENDER.find((x) => x[0] === t.land);
    return '<div class="feld">' + beschriftung + '<div class="tel-zeile"><input type="hidden" name="Tel_Land" value="' + t.land + '">' +
      '<button type="button" class="tel-land" data-act="tel-land-auf" aria-label="Land wählen" aria-haspopup="listbox">' + telLandKnopf(t.land) + '</button>' +
      '<input name="tel" id="tel-nr" type="tel" inputmode="tel" value="' + esc(t.nr) + '" placeholder="' + esc(l ? l[3] : '+48 123 456 789') + '" autocomplete="off">' +
      '<div class="tel-liste" id="tel-liste" role="listbox" hidden>' + LAENDER.map((x) => '<button type="button" role="option" data-act="tel-land" data-k="' + x[0] + '"><span class="tel-flagge">' + flagge(x[0]) + '</span><span class="tel-vw">+' + x[2] + '</span><span class="klein">' + esc(x[1]) + '</span></button>').join('') +
      '<button type="button" role="option" data-act="tel-land" data-k="XX"><span class="tel-flagge">' + flagge('XX') + '</span><span>Anderes Land (mit + eingeben)</span></button></div></div>' +
      '<div class="klein" id="tel-vorschau">' + esc(telVorschau(t.land, t.nr)) + '</div></div>';
  }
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
    toastTimer = setTimeout(() => el.remove(), opts.ms || (opts.knopf ? 8000 : opts.art === 'hinweis' ? 4500 : 3000));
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
  function melden(bereich, e, person) {
    if (!navigator.onLine || !S.auth) return;
    let m = String((e && e.message) || e || '');
    [person || {}, (S.flow && S.flow.person) || {}].concat(S.queue.map((x) => x.person)).forEach((p) => {
      [p.vor, p.nach, p.geb, p.email, p.tel, p.plz, p.ort, p.strasse, p.beruf].filter(Boolean).forEach((t) => { m = m.split(t).join('***'); });
    });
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
      if (r.fwko) fwkoUebernehmen(r.fwko);
      const alt = S.vorlagen || { docs: [], bytes: {}, logo: null, schriften: {} };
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
      // Seit 2.6: Schriften aus dem Unterordner „Schriftart“ (für den Steckbrief), nur bei Änderung neu laden
      const schriften = {};
      for (const sc of (r.schriften || [])) {
        const a = (alt.schriften || {})[sc.name];
        if (a && a.geaendert === sc.geaendert) { schriften[sc.name] = a; continue; }
        const f = await api('datei', { id: sc.id });
        if (f && f.ok) { schriften[sc.name] = { bytes: b64zuBytes(f.b64), geaendert: sc.geaendert }; neu++; sbSchriften = null; }
      }
      const geandert = neu > 0 || alt.docs.map((d) => d.id).join() !== r.docs.map((d) => d.id).join();
      S.vorlagen = { docs: r.docs, bytes: bytes, logo: lg, schriften: schriften, stand: geandert || !alt.stand ? new Date().toISOString() : alt.stand };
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
  // Seit 2.5: Unterlagen mit „fotoWartet“ bleiben am Tablet, bis das Foto da ist (oder „Ohne Foto senden“)
  const sendbar = (e) => !e.fotoWartet;
  const fotoFehlt = () => S.queue.filter((e) => e.fotoWartet);
  const versandOffen = () => S.queue.filter(sendbar).length;
  async function qSpeichern(e) { await tx('queue', 'readwrite', (s) => s.put(e)); renderStatus(); }
  function senden() {
    if (sendeP) return sendeP.then(() => (S.queue.some(sendbar) ? senden() : undefined));
    sendeP = sendenLauf().finally(() => { sendeP = null; S.sendet = false; renderStatus(); sanftRendern(); });
    return sendeP;
  }
  // Seit 2.8.0: aus dem Porträt (3:4) ein Mini-Bild und eine Ansicht für die FWKO-App machen; seit 2.9.0 ist die Ansicht zugleich das Ausweisfoto in der Mail (JPG, Base64 ohne Kopf)
  function fotoVerkleinert(b64) {
    return new Promise((ok) => {
      const img = new Image();
      img.onload = () => {
        const mach = (w, h, q) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, w, h); return c.toDataURL('image/jpeg', q).split(',')[1]; };
        try { ok({ mini: mach(160, 213, 0.8), ansicht: mach(600, 800, 0.85) }); } catch (x) { ok(null); }
      };
      img.onerror = () => ok(null);
      img.src = 'data:image/jpeg;base64,' + b64;
    });
  }
  async function sendenLauf() {
    if (!S.auth) return;
    for (const e of S.queue.slice()) {
      if (!sendbar(e) || !S.queue.includes(e)) continue;
      if (!navigator.onLine) { e.fehler = 'kein Internet'; break; }
      S.sendet = true; renderStatus();
      try {
        // Seit 2.8.0: Mini-Bild (160 × 213) und Ansicht (600 × 800) für die FWKO-App macht das Tablet selbst
        const klein = e.foto ? await fotoVerkleinert(e.foto.b64) : null;
        const r = await api('senden', { person: e.person, items: e.items, foto: e.foto ? Object.assign({ b64: e.foto.b64 }, klein || {}) : null, steckbrief: e.steckbrief ? { b64: e.steckbrief.b64 } : null,
          meta: { id: e.id, vorgang: e.vorgang, erfasst: e.erfasst, t: e.t, ohneFoto: !!e.ohneFoto } });
        if (!r || !r.ok) throw new Error((r && (r.meldung || r.fehler)) || 'Senden fehlgeschlagen');
        if (r.fwko) fwkoUebernehmen(r.fwko);
        S.gesendet.unshift({ wer: e.person.vor + ' ' + e.person.nach, um: uhr(), n: e.items.length, foto: !!e.foto, steckbrief: !!e.steckbrief });
        S.sendFehler = '';
        await qWeg(e.id);
      } catch (err) {
        e.versuche = (e.versuche || 0) + 1; e.fehler = String((err && err.message) || err).slice(0, 160);
        S.sendFehler = e.fehler;
        await tx('queue', 'readwrite', (s) => s.put(e));
        if (navigator.onLine && e.versuche === 3) melden('Senden (wiederholt fehlgeschlagen)', err, e.person);
        break;
      }
    }
  }

  // ── Status-Punkt im Kopf ────────────────────────────────────
  function statusInfo() {
    const n = versandOffen(), f = fotoFehlt().length;
    if (S.sendet) return ['#FFE08A', 'sendet …'];
    if (!navigator.onLine) return ['#D6D6D6', 'offline' + (n ? ' · ' + n + ' warten' : '')];
    if (S.gesperrt) return ['#FFB4B4', 'nicht freigeschaltet'];
    if (S.sendFehler && n) return ['#FFB4B4', 'Fehler beim Senden'];
    if (n) return ['#FFE08A', n + ' warten'];
    if (f) return ['#FFE08A', f === 1 ? '1 Foto fehlt' : f + ' Fotos fehlen'];
    return ['#7CE38B', 'bereit'];
  }
  function statusHtml() { const s = statusInfo(); return '<i style="background:' + s[0] + '"></i>' + esc(s[1]); }
  // Gelbes Band oben auf allen Seiten, solange der Testmodus läuft
  function testband() {
    testmodusPruefen();
    const an = !!(S.auth && S.test);
    let el = document.getElementById('testband');
    document.documentElement.classList.toggle('testmodus', an);
    if (!an) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'testband'; el.setAttribute('role', 'status'); document.body.insertBefore(el, document.body.firstChild); }
    const t = 'Testmodus aktiv' + testBisText() + ' – Mails gehen nur an Admin';
    if (el.textContent !== t) el.textContent = t;
  }
  function renderStatus() {
    testband();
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
    testmodusPruefen(); testband();
    if (!S.auth) { $app.innerHTML = S.einrichtung ? seiteEinrichtung() : seiteOhneEinrichtung(); return; }
    if (S.flow) { flowRendern(); return; }
    const r = route();
    if (r !== 'einstellungen') S.entsperrtBis = 0;
    let h;
    switch (r) {
      case 'neu': h = seiteNeu(); break;
      case 'status': h = seiteStatus(); break;
      case 'fotos': h = seiteFotos(); break;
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
    const n = versandOffen(), f = fotoFehlt().length, v = S.vorlagen, t = texte();
    let h = kopf('Unterlagen', 'RK Seiersberg' + (S.test ? ' · Testmodus' : ''), { hilfe: 'start' }) + '<main class="inhalt">';
    if (S.gesperrt) h += '<div class="karte rot"><div class="fett">Dieses Tablet ist nicht mehr freigeschaltet.</div><div>Bitte beim Betreuer einen neuen Einrichtungslink holen. Wartende Unterlagen bleiben gespeichert.</div></div>';
    if (f) h += '<div class="karte foto-hinweis" id="foto-hinweis"><div class="zeile oben">' + ICON.kamera + '<div class="wachsen"><div class="fett">' +
      (f === 1 ? 'Bei 1 Person fehlt noch das Foto' : 'Bei ' + f + ' Personen fehlt noch das Foto') + '</div>' +
      '<div class="klein">Die Unterlagen warten am Tablet und werden erst mit Foto gesendet.</div></div></div>' +
      '<a class="knopf haupt" href="#/fotos">' + ICON.kamera + 'Fotos machen</a></div>';
    const fw = S.fwko, fwHaengt = fwkoHaengt();
    if (fwHaengt) h += '<div class="karte foto-hinweis" id="fwko-hinweis"><div class="zeile oben">' + ICON.warnung + '<div class="wachsen"><div class="fett">Meldung an die FWKO-App hängt seit über 1 Tag</div>' +
      '<div class="klein">Bitte dem Betreuer Bescheid geben. Die Unterlagen-Mails sind davon nicht betroffen.</div></div></div>' +
      '<a class="knopf haupt" href="#/status">' + ICON.senden + 'Versand-Status ansehen</a></div>';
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
      '<a class="kachel" href="#/fotos" id="kachel-fotos">' + ICON.kamera + (f ? '<span class="badge">' + f + '</span>' : '') +
        '<div><b>Fotos</b><br><span>' + (f ? (f === 1 ? '1 Foto fehlt' : f + ' Fotos fehlen') : 'Alle Fotos da') + '</span></div></a>' +
      '<a class="kachel" href="#/status" id="kachel-status">' + ICON.senden + (n ? '<span class="badge">' + n + '</span>' : fwHaengt ? '<span class="badge" aria-label="Achtung">!</span>' : '') +
        '<div><b>Versand-Status</b><br><span>' + (n ? n + (n === 1 ? ' Unterlage wartet' : ' Unterlagen warten') : f ? f + ' warten auf Foto' : 'Alles gesendet') +
        (fw && fw.wartet ? ' · FWKO: ' + fw.wartet + (fw.wartet === 1 ? ' wartet' : ' warten') : '') + '</span></div></a>' +
      '<button class="kachel quer" data-act="einstellungen">' + ICON.zahnrad + '<div><b>Einstellungen</b><br><span>Nur für Betreuer</span></div></button></div>';
    if (!v) h += '<div class="karte gelb"><div class="fett">Die Dokumente sind noch nicht am Tablet.</div><div class="klein">Dafür wird einmal Internet benötigt.</div>' +
      '<button class="knopf" data-act="vorlagen-laden">Jetzt laden</button></div>';
    h += '<div class="klein fussnote">Version ' + APP_VERSION + (v ? ' · Dokumente vom ' + datum(v.stand) : '') + '</div></main>';
    return h;
  }

  // Pflichtfrage Praktikum: zwei große Knöpfe (Ja / Nein), keiner vorausgewählt
  function praktikumFeld(wert) {
    const k = (v, t) => '<label class="wahlknopf ' + v + '"><input type="radio" name="praktikum" value="' + v + '"' + (wert === v ? ' checked' : '') + '><span>' + t + '</span></label>';
    return '<fieldset class="feld wahlfeld"><legend>Praktikum (Volontariat)?</legend><div class="wahl2">' + k('ja', 'Ja') + k('nein', 'Nein') + '</div></fieldset>';
  }
  function seiteNeu() {
    const v = S.vorlagen;
    let h = kopf('Neues Erstgespräch', 'Angaben zur Person', { zurueck: '#/start', hilfe: 'neu' }) + '<main class="inhalt">' +
      '<form class="karte" data-form="neu" autocomplete="off" novalidate>' +
      '<div class="felder2"><label class="feld">Vorname<input name="vor" autocapitalize="words"></label><label class="feld">Nachname<input name="nach" autocapitalize="words"></label></div>' +
      '<label class="feld">Geburtsdatum<input name="geb" inputmode="numeric" placeholder="TT.MM.JJJJ" data-datum></label>' +
      '<div id="neu-hinweis"></div>' +
      (zusatzAn() ? adresseFelder({}) : '') +
      '<label class="feld">E-Mail<input name="email" type="email" inputmode="email" autocapitalize="off" autocomplete="off"></label>' +
      telefonFeld('', 'Telefon privat') +
      '<div class="klein">E-Mail und Telefon werden gut lesbar ins Personaldatenblatt gedruckt.</div>' +
      praktikumFeld('') +
      (zusatzAn() ? steckbriefFelder({}) : '') +
      '<p class="fehlertext" id="neu-fehler"></p>' +
      '<button class="knopf haupt breit" type="submit">Starten</button></form>';
    if (v) {
      h += '<div class="abschnitt">Diese Dokumente werden ausgefüllt</div>' + v.docs.map((d, i) =>
        '<div class="karte" style="flex-direction:row;align-items:center"><div class="doku-icon">PDF</div><div class="wachsen"><div class="fett">' + (i + 1) + '. ' + esc(titel(d.name)) + '</div></div></div>').join('');
    } else h += '<div class="karte gelb">Die Dokumente sind noch nicht am Tablet. Bitte einmal mit Internet verbinden.</div>';
    return h + '</main>';
  }

  function seiteStatus() {
    const n = versandOffen(), f = fotoFehlt().length;
    let h = kopf('Versand-Status', statusInfo()[1], { zurueck: '#/start', hilfe: 'status' }) + '<main class="inhalt">' +
      '<div class="karte"><div class="zeile"><div class="wachsen"><div class="fett">' + (navigator.onLine ? 'Internet verbunden' : 'Kein Internet') + '</div>' +
      '<div class="klein">' + (n ? (n === 1 ? '1 Unterlage wartet' : n + ' Unterlagen warten') + ' auf Versand' : 'Nichts zu senden') + (f ? ' · ' + f + ' warten auf Foto' : '') + (S.sendet ? ' · wird gerade gesendet …' : '') + '</div></div>' +
      '<button class="knopf klein-k" data-act="jetzt-senden"' + (n && navigator.onLine ? '' : ' disabled') + '>Jetzt senden</button></div></div>';
    h += fwkoKarte();
    fwkoBeiBedarf();
    h += '<div class="abschnitt">Wartet am Tablet</div>';
    if (!S.queue.length) h += '<div class="leer">Nichts offen.</div>';
    S.queue.forEach((e) => {
      h += '<div class="karte eintrag"><div class="doku-icon">' + e.items.length + '</div><div class="wachsen"><div class="fett">' + esc(e.person.vor + ' ' + e.person.nach) + '</div>' +
        '<div class="klein">Erfasst ' + esc(e.erfasst) + ' · ' + e.items.length + ' Dokumente' + (e.foto ? ' + Foto' : e.ohneFoto ? ' · ohne Foto' : '') + (e.steckbrief ? ' · Steckbrief' : '') + '</div>' +
        (e.fotoWartet ? '<div>' + pill('due', 'wartet auf Foto') + '</div>' : '') +
        (e.versuche ? '<div class="klein" style="color:var(--rot-text)">Versuche: ' + e.versuche + (e.fehler ? ' – ' + esc(e.fehler) : '') + '</div>' : '') +
        '</div>' + (e.fotoWartet ? '<button class="knopf klein-k" data-act="foto" data-id="' + esc(e.id) + '">' + ICON.kamera + 'Foto</button>' : '') +
        '<button class="knopf klein-k" data-act="verwerfen" data-id="' + esc(e.id) + '">Verwerfen</button></div>';
    });
    h += '<div class="abschnitt">Gesendet seit dem Öffnen der App</div>';
    if (!S.gesendet.length) h += '<div class="leer">Noch nichts.</div>';
    S.gesendet.forEach((x) => { h += '<div class="karte eintrag"><div class="doku-icon ok">' + ICON.haken.replace('<svg', '<svg style="width:1.2rem;height:1.2rem"') + '</div><div class="wachsen"><div class="fett">' + esc(x.wer) + '</div><div class="klein">' + esc(x.um) + ' Uhr · ' + x.n + ' Dokumente' + (x.foto ? ' + Foto' : '') + (x.steckbrief ? ' · Steckbrief' : '') + '</div></div></div>'; });
    return h + '</main>';
  }

  // ── Seit 2.10: Meldungen an die FWKO-App (Stand von der Schnittstelle, ohne Namen) ──
  const TAG = 24 * 3600000;
  function zeitText(t) {
    const g = new Date(); g.setDate(g.getDate() - 1);
    const d = datum(t);
    return (d === heute() ? 'heute ' : d === datum(g.getTime()) ? 'gestern ' : 'am ' + d.slice(0, 6) + ' ') + uhr(t);
  }
  const fwkoHaengt = () => !!(S.fwko && S.fwko.wartet && S.fwko.seit && Date.now() - S.fwko.seit > TAG);
  function fwkoUebernehmen(f) {
    if (!f) return;
    S.fwko = { wartet: Math.max(0, Number(f.wartet) || 0), seit: Number(f.seit) || 0, gemeldet: !!f.gemeldet, geholt: Date.now() };
    S.fwkoWiederAb = Math.max(S.fwkoWiederAb || 0, Number(f.wiederAb) || 0);
    S.fwkoAlt = false;
    speichere(LS.fwko, S.fwko);
  }
  async function fwkoAbrufen(nachholen) {
    if (!S.auth || !navigator.onLine || S.fwkoLaeuft) return;
    S.fwkoAbruf = Date.now();
    if (nachholen) { S.fwkoLaeuft = true; S.fwkoErg = ''; sanftRendern(); }
    try {
      const r = await api('fwko_status', nachholen ? { nachholen: true } : {});
      if (r && r.fehler === 'unbekannt') { S.fwkoAlt = true; return; } // Schnittstelle noch vor 2.10
      if (!r || !r.ok) throw new Error((r && (r.meldung || r.fehler)) || 'keine Antwort');
      fwkoUebernehmen(r);
      if (nachholen) S.fwkoErg = r.gesperrt ? 'Gerade erst versucht – bitte kurz warten.' : r.wartet ? 'Klappt noch nicht. Nächster Versuch automatisch in einer Stunde.' : 'Geklappt – alles zugestellt.';
    } catch (e) {
      if (nachholen) S.fwkoErg = 'Abfrage nicht möglich: ' + (e.message || e);
    } finally {
      if (nachholen) { S.fwkoLaeuft = false; S.fwkoWiederAb = Math.max(S.fwkoWiederAb || 0, Date.now() + 60000); }
      sanftRendern();
    }
  }
  // Beim Öffnen des Versand-Status nachfragen (höchstens alle 30 Sekunden)
  function fwkoBeiBedarf() {
    if (navigator.onLine && S.auth && !S.fwkoLaeuft && Date.now() - (S.fwkoAbruf || 0) > 30000) setTimeout(() => fwkoAbrufen(false), 0);
    // Knopf nach der Wartezeit wieder freigeben
    const warte = (S.fwkoWiederAb || 0) - Date.now();
    if (warte > 0 && !S.fwkoTimer) S.fwkoTimer = setTimeout(() => { S.fwkoTimer = null; if (route() === 'status') sanftRendern(); }, warte + 250);
  }
  function fwkoKarte() {
    const f = S.fwko, jetzt = Date.now();
    const karte = (art, icon, inhalt) => '<div class="karte fwko-karte ' + art + '" id="fwko-karte"><div class="zeile oben"><span class="fwko-ic">' + icon + '</span><div class="wachsen">' +
      '<div class="fett">An die FWKO-App</div>' + inhalt + '</div></div>';
    const stand = f && f.geholt ? 'Stand ' + (datum(f.geholt) === heute() ? '' : datum(f.geholt) + ' ') + uhr(f.geholt) + ' Uhr' : '';
    const erg = S.fwkoErg ? '<div class="fwko-erg" role="status">' + esc(S.fwkoErg) + '</div>' : '';
    if (S.fwkoAlt) return karte('', ICON.wolke, '<div class="klein">Noch nicht verfügbar – die Schnittstelle (Code.gs) ist älter als 2.10. Bitte dem Betreuer Bescheid geben.</div>') + '</div>';
    if (!navigator.onLine) return karte('', ICON.wolke, '<div class="klein">Gerade nicht abrufbar – kein Internet.</div>' +
      (f ? '<div class="klein">Zuletzt (' + esc(stand.replace('Stand ', '')) + '): ' + (f.wartet ? f.wartet + (f.wartet === 1 ? ' Meldung wartete' : ' Meldungen warteten') : 'alles zugestellt') + '.</div>' : '')) + '</div>';
    if (!f) return karte('', ICON.wolke, '<div class="klein">Stand wird abgefragt …</div>') + '</div>';
    if (!f.wartet) return karte('ok', ICON.haken, '<div class="klein">Alles zugestellt.</div><div class="klein">' + esc(stand) + '</div>') + erg + '</div>';
    const alt = fwkoHaengt(), sperre = S.fwkoLaeuft || (S.fwkoWiederAb || 0) > jetzt;
    const knopfText = S.fwkoLaeuft ? 'Wird versucht …' : sperre ? 'Wieder möglich um ' + uhr(S.fwkoWiederAb) : 'Jetzt nochmal versuchen';
    return karte(alt ? 'alt' : 'wartet', ICON.uhr,
      '<div class="fwko-zahl">' + (f.wartet === 1 ? '1 Meldung wartet' : f.wartet + ' Meldungen warten') + ' – wird stündlich wiederholt</div>' +
      (f.seit ? '<div class="klein">Älteste wartet seit ' + esc(zeitText(f.seit)) + '.</div>' : '') +
      (f.gemeldet ? '<div class="klein">Der Betreuer wurde per Mail informiert.</div>' : '') +
      '<div class="klein">Die Unterlagen-Mails sind davon nicht betroffen. ' + esc(stand) + '</div>') +
      '<button class="knopf leise" data-act="fwko-nochmal" id="fwko-nochmal"' + (sperre ? ' disabled' : '') + '>' + ICON.nochmal + esc(knopfText) + '</button>' + erg + '</div>';
  }

  // Fotoliste: alle Personen, deren Unterlagen noch auf das Foto warten
  function seiteFotos() {
    const liste = fotoFehlt(), f = liste.length;
    let h = kopf('Fotos', f ? (f === 1 ? '1 Foto fehlt' : f + ' Fotos fehlen') : 'Alle Fotos da', { zurueck: '#/start', hilfe: 'fotos' }) + '<main class="inhalt">';
    if (!f) return h + '<div class="karte foto-schritt"><div class="foto-platz gross">' + ICON.haken + '</div><div class="gross">Kein Foto offen</div>' +
      '<div class="klein">Alle Unterlagen haben ihr Foto oder sind schon gesendet.</div><a class="knopf haupt breit" href="#/start">Zur Startseite</a></div></main>';
    h += '<div class="klein">Person antippen, dann das Foto machen. Danach gehen Unterlagen und Foto gemeinsam hinaus.</div>';
    liste.forEach((e) => {
      h += '<div class="karte"><button class="person-zeile" data-act="foto" data-id="' + esc(e.id) + '"><span class="foto-platz">' + ICON.person + '</span>' +
        '<span class="wachsen"><span class="fett" style="display:block">' + esc(e.person.vor + ' ' + e.person.nach) + '</span>' +
        '<span class="klein" style="display:block">Unterlagen fertig · erfasst ' + esc(e.erfasst) + '</span>' +
        '<span style="display:block;margin-top:0.3rem">' + pill('due', 'Foto fehlt') + '</span></span><span class="pfeil" aria-hidden="true">›</span></button>' +
        '<button class="knopf klein-k leise" data-act="ohne-foto" data-id="' + esc(e.id) + '">' + ICON.senden + 'Ohne Foto senden</button></div>';
    });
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
      '<div class="klein">Das Eintrittsdatum bleibt leer – das trägt der Bezirk ein.</div>' +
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
          (zusatzAn(p) ? adresseFelder(p) : '') +
          '<label class="feld">E-Mail<input name="email" type="email" inputmode="email" autocapitalize="off" value="' + esc(p.email || '') + '"></label>' +
          telefonFeld(p.tel || '', 'Telefon privat') +
          praktikumFeld(p.praktikum === true ? 'ja' : p.praktikum === false ? 'nein' : '') +
          (zusatzAn(p) ? steckbriefFelder(p) : '') +
          '<p class="fehlertext" id="angaben-fehler"></p><button class="knopf haupt breit" type="submit">Speichern</button></form>' +
          (S.flow.ansicht === 'dokument' ? '<button class="dezent" data-act="neubeginnen">Erstgespräch abbrechen</button>' : ''));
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
  function frage(titelText, text, ja, fn, gefahr) { S.modal = { typ: 'frage', titel: titelText, text: text, ja: ja, gefahr: gefahr }; S.frageFn = fn; zeigeModal(); }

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
      if (versandOffen()) senden();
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
      ansicht: null, start: Date.now(), vorbelegung: { hauptdienststelle: (vb.hauptdienststelle || '').trim() } };
    history.pushState(null, '', '#/erfassung');
    wachHalten(true);
    await go(0);
  }
  function flowRendern() {
    const fl = S.flow;
    if (fl.ansicht === 'pruefen') pruefenZeigen();
    else if (fl.ansicht === 'fertig') { $app.innerHTML = fertigHtml(); }
    else if (fl.ansicht === 'foto') { $app.innerHTML = '<div class="seite">' + fotoSchrittHtml() + '</div>'; }
    else if (!document.getElementById('d-seiten')) go(fl.idx);
  }
  function wert(f) {
    const fl = S.flow, p = fl.person;
    return { vor: p.vor, nach: p.nach, name: p.vor + ' ' + p.nach, geb: p.geb, ort: F.ORT + ', ' + datum(fl.start),
      hauptdienststelle: fl.vorbelegung.hauptdienststelle, email: p.email, tel: p.tel, plz: p.plz, wohnort: p.ort, strasse: p.strasse, hausnr: p.hausnr,
      beruf: p.beruf }[f] || '';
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
  // Seit 2.7: Kästchen-Gruppen („eins“) – jeder Strich zählt für das Kästchen, in dem die meisten seiner Punkte liegen.
  // So zählt ein leicht überstehendes Kreuz nicht als zweites Kästchen.
  function angekreuzt(striche, zonen, min) {
    const n = zonen.map(() => 0);
    (striche || []).forEach((s) => {
      let best = -1, bn = 0;
      zonen.forEach((z, i) => { const k = imBereich([s], z); if (k > bn) { bn = k; best = i; } });
      if (best >= 0) n[best] += bn;
    });
    return n.filter((x) => x >= min).length;
  }
  // Stand eines Pflichtfelds: 'ok' | 'fehlt' | 'mehrere'
  function feldStand(st, f) {
    if (f[4] === 'eins') { const k = angekreuzt(st, f[1], f[2]); return k === 0 ? 'fehlt' : k > 1 ? 'mehrere' : 'ok'; }
    return inZonen(st, f[1]) >= f[2] ? 'ok' : 'fehlt';
  }
  const kurzName = (f) => f[0].replace(/\s*\(ein Kästchen\)/, '');
  function wahl(st, x0, x1, a, b) {
    const e = imBereich(st, [x0, a - 2, x1, a + 13]), n = imBereich(st, [x0, b - 2, x1, b + 13]);
    return !e && !n ? 'fehlt' : e && n && e < 3 * n && n < 3 * e ? 'beide' : 'ok';
  }
  function markierungenFuer(name, pi) {
    const c = pruefung(name), out = [];
    if (!c) return out;
    if (c.req && c.req.page === pi) c.req.fields.forEach((f) => out.push({ r: f[3] || f[1][0], name: f[0], fertig: (st) => feldStand(st, f) === 'ok',
      info: (st) => (feldStand(st, f) === 'mehrere' ? kurzName(f) + ': nur ein Kästchen ankreuzen' : '') }));
    if (c.choices && c.choices.page === pi) {
      const x0 = c.choices.x[0], x1 = c.choices.x[1];
      c.choices.rows.forEach((row) => out.push({ r: [x0 + 1, row[1] - 3, x1 + 2, row[2] + 14], name: 'Entscheidung „' + row[0] + '“', fertig: (st) => wahl(st, x0, x1, row[1], row[2]) === 'ok' }));
    }
    if (c.sign && c.sign.page === pi) out.push({ r: c.sign.hl || c.sign.r, name: 'Unterschrift', unterschrift: true, fertig: (st) => imBereich(st, c.sign.r) >= 6 });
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
      const st = s.strokes[c.req.page], stand = c.req.fields.map((f) => [f, feldStand(st, f)]);
      const mf = stand.filter((x) => x[1] === 'fehlt').map((x) => x[0]), mehr = stand.filter((x) => x[1] === 'mehrere').map((x) => x[0]);
      const erst = stand.find((x) => x[1] !== 'ok'), t = [];
      if (mf.length) t.push('Pflichtfelder fehlen (' + mf.length + '): ' + mf.map((f) => f[0]).join(', '));
      if (mehr.length) t.push('Nur ein Kästchen ankreuzen: ' + mehr.map(kurzName).join(', '));
      out.push({ ok: !erst, page: c.req.page, y: erst ? (erst[0][3] || erst[0][1][0])[1] : 0,
        text: t.length ? t.join(' · ') : 'Alle Pflichtfelder ausgefüllt' });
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
    if (S.flow.person.zusatz && typeof S.flow.person.steckbrief !== 'boolean') out.push({ angaben: true, text: 'Angaben: Steckbrief in die WhatsApp-Gruppe – Ja oder Nein antippen' });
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
      '<div class="segment" role="group" aria-label="Strichstärke">' +
      [[0.9, 'Dünn', 1], [1.5, 'Mittel', 2], [2.8, 'Dick', 4]].map((s) => '<button data-act="stift" data-w="' + s[0] + '" class="' + (ED.stift === s[0] ? 'an' : '') + '"><i style="height:' + s[2] + 'px"></i>' + s[1] + '</button>').join('') +
      '</div><button class="knopf klein-k werkzeug" data-act="radierer" id="d-radierer">' + ICON.radierer + 'Radierer</button>' +
      '<button class="knopf klein-k werkzeug" data-act="undo">' + ICON.undo + 'Rückgängig</button></div>' +
      '<div class="pdf-hinweis" id="d-hinweis"><span class="wachsen" id="d-hinweis-text"></span>' +
      '<button class="knopf klein-k" data-act="naechstes-feld" id="d-naechstes"></button></div>' +
      '<div class="pdf-seiten" id="d-seiten"><div id="d-inhalt"></div></div>' +
      '<div class="pdf-fuss"><button class="knopf" data-act="dok-zurueck" id="d-zurueck">Zurück</button><span class="meldung" id="d-meldung"></span>' +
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
    ED.ziel = null; ED.hinweis = dokHinweis();
    document.getElementById('d-schritte').innerHTML = schritteHtml();
    const seiten = document.getElementById('d-seiten');
    document.getElementById('d-inhalt').innerHTML = '<div class="laden">Lade …</div>'; seiten.scrollTop = 0; seiten.scrollLeft = 0;
    ED.zoom = 1;
    const s = fl.store[fl.idx];
    ED.history = s ? s.history || [] : [];
    const pdfjs = await pdfjsLaden();
    ED.pdf = await pdfjs.getDocument({ data: fl.bytes[d.id].slice() }).promise;
    fingerBinden();
    ED.pages = s ? s.strokes.map((st) => ({ strokes: st })) : [];
    await seitenZeichnen();
    dokStand();
    if (pg || y) {
      const w = ED.pages[pg || 0];
      if (w) seiten.scrollTop = Math.max(0, w.wrap.offsetTop + (y || 0) * w.scale - (y ? seiten.clientHeight / 3 : 8));
    }
  }
  // Seiten (neu) zeichnen; Striche bleiben in PDF-Koordinaten erhalten
  // fokus = { x, y } Punkt im Sichtbereich, der beim Zoomen an seiner Stelle bleiben soll; faktor = Verhältnis neu/alt
  async function seitenZeichnen(fokus, faktor) {
    ED.busy = true;
    try {
      const box = document.getElementById('d-seiten'), inhalt = document.getElementById('d-inhalt'), behalten = ED.pages.map((p) => p.strokes), name = S.flow.docs[S.flow.idx].name;
      const anteil = box.scrollTop / (box.scrollHeight || 1);
      const fx = fokus ? box.scrollLeft + fokus.x : 0, fy = fokus ? box.scrollTop + fokus.y : 0;
      const basis = Math.min(box.clientWidth - 16, 1100) * ED.zoom, dprMax = window.devicePixelRatio || 1;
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
          if (ED.ziel && ED.ziel.p === p - 1 && ED.ziel.y === m.r[1] && ED.ziel.x === m.r[0]) el.classList.add('ziel');
          return { el: el, m: m, knopf: knopf };
        });
        const bx = bg.getContext('2d');
        await page.render({ canvasContext: bx, viewport: vp }).promise;
        eintraegeZeichnen(bx, scale * dpr, eintraegeFuer(name, p - 1));
        const st = { i: p - 1, wrap: wrap, tinte: tinte, strokes: behalten[p - 1] || [], scale: scale, dpr: dpr, hl: hl };
        seiten.push(st); neu.append(wrap);
      }
      inhalt.style.transform = ''; inhalt.textContent = ''; inhalt.append(neu);
      ED.pages = seiten;
      seiten.forEach((st) => { stiftBinden(st); neuMalen(st); });
      if (fokus) { box.scrollLeft = Math.max(0, fx * faktor - fokus.x); box.scrollTop = Math.max(0, fy * faktor - fokus.y); }
      else box.scrollTop = anteil * box.scrollHeight;
    } finally { ED.busy = false; }
  }
  function markierungenAktualisieren(st) {
    st.hl.forEach((x) => {
      const f = x.m.fertig(st.strokes); x.el.classList.toggle('weg', f); if (x.knopf) x.knopf.hidden = f;
      if (f && x.el.classList.contains('ziel')) { x.el.classList.remove('ziel'); ED.ziel = null; }
      // Seit 2.7: mehrere Kästchen angekreuzt → Name im Balken aktualisieren
      if (!f && ED.ziel && ED.ziel.p === st.i && ED.ziel.y === x.m.r[1] && ED.ziel.x === x.m.r[0]) ED.ziel.name = (x.m.info && x.m.info(st.strokes)) || x.m.name;
    });
    dokStand();
  }
  // Hinweis des Dokuments (oben im Balken)
  function dokHinweis() {
    const fl = S.flow, d = fl.docs[fl.idx], hw = F.HINWEISE.find((x) => x[0].test(d.name));
    let h = hw ? hw[1] : '';
    if (minderjaehrig(fl.person) && F.VORBELEGUNG.re.test(d.name)) h += (h ? ' ' : '') + F.HINWEIS_MINDERJAEHRIG;
    return h;
  }
  const offeneFelder = () => { const o = []; ED.pages.forEach((st) => st.hl.forEach((x) => { if (!x.el.classList.contains('weg')) o.push({ st: st, x: x }); })); return o; };
  // Seit 2.7: erstes Kästchen-Feld mit mehreren Kreuzen (für den Hinweis im Balken)
  const mehrfachInfo = () => { for (const o of offeneFelder()) { const t = o.x.m.info && o.x.m.info(o.st.strokes); if (t) return t; } return ''; };
  // Stand des offenen Dokuments: Balken blau/grün, Zähler „Nächstes Feld“, Weiter gesperrt oder frei
  function dokStand() {
    const fl = S.flow, bar = document.getElementById('d-hinweis');
    if (!fl || fl.ansicht !== 'dokument' || !bar || !ED.pages.length) return;
    fl.store[fl.idx] = { strokes: ED.pages.map((p) => p.strokes), history: ED.history };
    const fertig = dokOk(fl.idx), offen = offeneFelder().length, n = fl.docs.length;
    const weiterText = fl.maxReached >= n ? 'Zur Prüfung' : fl.idx === n - 1 ? 'Prüfen' : 'Weiter';
    bar.classList.toggle('fertig', fertig);
    const txt = document.getElementById('d-hinweis-text');
    let t;
    const mehrfach = fertig ? '' : mehrfachInfo();
    if (fertig) t = ICON.haken.replace('<svg', '<svg class="haken-klein"') + ' <b>Alles ausgefüllt</b> – weiter mit „' + weiterText + '“.';
    else if (ED.ziel) t = 'Als Nächstes: <b class="ziel-name">' + esc(ED.ziel.name) + '</b> (gelb markiert)';
    else if (mehrfach) t = '<b class="ziel-name">' + esc(mehrfach) + '</b> – das falsche Kreuz mit dem Radierer entfernen.';
    else t = ED.hinweis || (offen ? 'Bitte die rot markierten Stellen ausfüllen.' : 'Bitte ausfüllen.');
    if (txt.innerHTML !== t) txt.innerHTML = t;
    bar.hidden = !fertig && !t;
    const nf = document.getElementById('d-naechstes');
    nf.hidden = fertig || !offen;
    nf.textContent = 'Nächstes Feld · ' + offen + ' offen';
    const w = document.getElementById('d-weiter');
    w.classList.toggle('gesperrt', !fertig); w.classList.toggle('haupt', fertig);
    w.setAttribute('aria-label', fertig ? weiterText : weiterText + ' – erst alles ausfüllen');
    const sch = document.getElementById('d-schritte'); if (sch) { const h = schritteHtml(); if (sch.innerHTML !== h) sch.innerHTML = h; }
  }
  function strich(st, a, b, w) { const t = [a, b]; t.w = w; malen(st.tinte.getContext('2d'), st.scale * st.dpr, [t]); }
  function neuMalen(st) {
    const x = st.tinte.getContext('2d');
    x.clearRect(0, 0, st.tinte.width, st.tinte.height);
    malen(x, st.scale * st.dpr, st.strokes);
    markierungenAktualisieren(st);
  }
  function stiftBinden(st) {
    const c = st.tinte;
    let cur = null, del = null;
    const pt = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / st.scale, (e.clientY - r.top) / st.scale]; };
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return; // Finger = blättern und zoomen (siehe fingerBinden)
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
      if (ED.radierer) { del = []; radieren(st, pt(e), del); return; }
      cur = [pt(e)]; cur.w = ED.stift; st.strokes.push(cur); ED.history.push({ i: st.i, add: cur }); strich(st, cur[0], cur[0], ED.stift);
    });
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (del) { radieren(st, pt(e), del); return; }
      if (!cur) return;
      const p = pt(e); strich(st, cur[cur.length - 1], p, cur.w); cur.push(p);
    });
    const ende = (e) => {
      if (e.pointerType === 'touch') return;
      if (del && del.length) ED.history.push({ i: st.i, del: del });
      const geaendert = !!cur || (del && del.length);
      del = null; cur = null;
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
    if (ED.busy || !ED.pdf) return;
    const z = d > 0 ? ZOOM_STUFEN.find((x) => x > ED.zoom + 0.01) : ZOOM_STUFEN.slice().reverse().find((x) => x < ED.zoom - 0.01);
    if (!z) { hinweis(d > 0 ? 'Größer geht es nicht.' : 'Kleiner geht es nicht.'); return; }
    const box = document.getElementById('d-seiten'), alt = ED.zoom;
    ED.zoom = z; await seitenZeichnen({ x: box.clientWidth / 2, y: box.clientHeight / 2 }, z / alt);
  }
  // Finger auf der Seitenfläche: ein Finger blättert, zwei Finger zoomen (wie am Handy)
  function fingerBinden() {
    const box = document.getElementById('d-seiten'), inhalt = document.getElementById('d-inhalt');
    if (!box || box.dataset.finger) return;
    box.dataset.finger = '1';
    const f = new Map();
    let pinch = null, last = null;
    const abstand = () => { const [a, b] = [...f.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    const mitte = () => { const [a, b] = [...f.values()], r = box.getBoundingClientRect(); return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top }; };
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      f.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (f.size === 2 && !ED.busy && ED.pdf) {
        const m = mitte();
        pinch = { d0: Math.max(abstand(), 1), m: m, r: 1 };
        inhalt.style.transformOrigin = (box.scrollLeft + m.x) + 'px ' + (box.scrollTop + m.y) + 'px';
        last = null;
      } else if (f.size === 1) last = { x: e.clientX, y: e.clientY };
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch' || !f.has(e.pointerId)) return;
      f.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && f.size >= 2) {
        pinch.r = Math.max(ZOOM_MIN / ED.zoom, Math.min(ZOOM_MAX / ED.zoom, abstand() / pinch.d0));
        inhalt.style.transform = 'scale(' + pinch.r + ')';
      } else if (last && f.size === 1) {
        box.scrollBy(last.x - e.clientX, last.y - e.clientY); last = { x: e.clientX, y: e.clientY };
      }
    });
    const ende = async (e) => {
      if (e.pointerType !== 'touch') return;
      f.delete(e.pointerId);
      if (pinch && f.size < 2) {
        const p = pinch; pinch = null; last = null;
        const z = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Math.round(ED.zoom * p.r * 20) / 20));
        if (Math.abs(z - ED.zoom) < 0.04 || ED.busy) { inhalt.style.transform = ''; return; }
        const alt = ED.zoom; ED.zoom = z;
        await seitenZeichnen(p.m, z / alt);
      } else if (!f.size) last = null;
    };
    box.addEventListener('pointerup', ende); box.addEventListener('pointercancel', ende);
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
  // Springt zur nächsten offenen Stelle (der Reihe nach), markiert sie gelb und nennt sie im Balken
  function naechstesFeld() {
    const box = document.getElementById('d-seiten');
    const offen = offeneFelder().map((o) => Object.assign(o, { top: o.st.wrap.offsetTop + o.x.m.r[1] * o.st.scale })).sort((a, b) => a.top - b.top || a.x.m.r[0] - b.x.m.r[0]);
    if (!offen.length) { dokStand(); if (!dokOk(S.flow.idx)) hinweis('Bitte noch etwas ins Dokument schreiben.'); return; }
    // Seit 2.7 auch nach x unterscheiden: mehrere Felder in einer Zeile (z. B. Krankenkasse, SV-Nr., Geburtsort) haben dieselbe Höhe
    const jetzt = ED.ziel ? offen.findIndex((o) => o.st.i === ED.ziel.p && o.x.m.r[1] === ED.ziel.y && o.x.m.r[0] === ED.ziel.x) : -1;
    const z = jetzt >= 0 ? offen[(jetzt + 1) % offen.length] : offen[0];
    document.querySelectorAll('.markierung.ziel').forEach((el) => el.classList.remove('ziel'));
    void z.x.el.offsetWidth; z.x.el.classList.add('ziel');
    ED.ziel = { p: z.st.i, y: z.x.m.r[1], x: z.x.m.r[0], name: (z.x.m.info && z.x.m.info(z.st.strokes)) || z.x.m.name || 'Markierte Stelle' };
    const r = z.x.m.r, sc = z.st.scale;
    box.scrollTo({ top: Math.max(0, z.top - box.clientHeight / 3), left: Math.max(0, r[0] * sc + z.st.wrap.offsetLeft - 24), behavior: 'smooth' });
    dokStand();
  }

  // ── Prüfseite ───────────────────────────────────────────────
  async function pruefenZeigen() {
    const fl = S.flow, p = fl.person, pr = probleme();
    S.probleme = pr;
    let h = kopf('Prüfen und senden', p.vor + ' ' + p.nach + ' · geb. ' + p.geb + (minderjaehrig(p) ? ' · unter 18' : '') + (p.praktikum === true ? ' · Praktikum' : ''), { hilfe: 'pruefen' }) +
      '<div class="werkzeuge"><nav class="schritte" aria-label="Fortschritt">' + schritteHtml() + '</nav><button class="knopf klein-k" data-act="angaben">Angaben ändern</button></div><main class="inhalt">';
    if (pr.length) h += '<div class="karte rot"><div class="fett">Senden noch nicht möglich – es fehlt noch:</div><div class="fehlliste">' +
      pr.map((x, k) => '<button data-act="springen" data-k="' + k + '">' + esc(x.text) + '<span class="pfeil">›</span></button>').join('') + '</div></div>';
    else h += '<div class="karte gruen"><div class="fett">Alles ausgefüllt.</div><div>Bitte noch kurz durchsehen. Dann „Jetzt senden“ – oder „Speichern – nächste Person“, wenn schon jemand wartet.</div></div>';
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
      '<button class="knopf' + (pr.length ? ' gesperrt' : '') + '" data-act="speichern" id="p-speichern">' + ICON.speichern + 'Speichern – nächste Person</button>' +
      '<button class="knopf ' + (pr.length ? 'gesperrt' : 'haupt') + '" data-act="senden" id="p-senden">' + ICON.senden + 'Jetzt senden</button></div>';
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
    });
    // Vermerk nur unsichtbar in den Dokumenteigenschaften – die Seiten sehen normal ausgefüllt aus
    doc.setSubject(sicher(vermerk.text));
    doc.setKeywords(['Vorgang ' + vermerk.vorgang, 'Unterlagen-App RK Seiersberg']);
    doc.setCreator('Unterlagen-App RK Seiersberg ' + APP_VERSION);
    doc.setProducer('Unterlagen-App RK Seiersberg');
    doc.setModificationDate(vermerk.zeit);
    return doc.saveAsBase64();
  }

  // speichern = true: in die Warteschlange und sofort zurück zur Startseite, gesendet wird im Hintergrund
  async function allesSenden(speichern) {
    if (ED.lock) return;
    const pr = probleme();
    if (pr.length) { hinweis((speichern ? 'Speichern' : 'Senden') + ' nicht möglich: ' + (pr.length === 1 ? '1 Punkt fehlt' : pr.length + ' Punkte fehlen') + '.'); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    ED.lock = true;
    const knopf = document.getElementById(speichern ? 'p-speichern' : 'p-senden');
    const knoepfe = ['p-senden', 'p-speichern'].map((id) => document.getElementById(id)).filter(Boolean);
    knoepfe.forEach((k) => { k.disabled = true; });
    if (knopf) knopf.textContent = 'Dokumente werden erstellt …';
    try {
      const fl = S.flow, erfasst = heute() + ' ' + uhr();
      const vorgang = fl.id.slice(-8).toUpperCase();
      const vermerk = { text: 'Elektronisch ausgefüllt am ' + heute() + ' um ' + uhr() + ' Uhr · Vorgang ' + vorgang + ' · Unterlagen-App RK Seiersberg', vorgang: vorgang, zeit: new Date() };
      const items = [];
      for (let i = 0; i < fl.docs.length; i++) items.push({ title: fl.docs[i].name.replace(/\.pdf$/i, ''), b64: await pdfBauen(i, vermerk) });
      // Seit 2.5: wartet am Tablet auf das Foto, gesendet wird erst danach
      const e = { id: fl.id, vorgang: vorgang, t: Date.now(), erfasst: erfasst, person: Object.assign({ minderjaehrig: minderjaehrig(fl.person) }, fl.person), items: items, versuche: 0, fehler: '',
        fotoWartet: true, foto: null, ohneFoto: false };
      await qNeu(e);
      await kvLoeschen('entwurf'); S.entwurf = null;
      if (speichern) {
        const wer = fl.person.vor + ' ' + fl.person.nach;
        zuruecksetzen();
        toast('Gespeichert: ' + wer + '. Das Foto fehlt noch – „Fotos machen“ auf der Startseite.');
        return;
      }
      fl.ansicht = 'foto'; fl.eintrag = e.id;
      $app.innerHTML = '<div class="seite">' + fotoSchrittHtml() + '</div>'; window.scrollTo(0, 0);
    } catch (err) {
      toast('Fehler beim Erstellen der Dokumente: ' + (err.message || err)); melden('Erstellen', err);
      if (S.flow && S.flow.ansicht === 'pruefen') pruefenZeigen(); else knoepfe.forEach((k) => { k.disabled = false; });
    } finally { ED.lock = false; }
  }
  function fertigHtml() {
    const r = S.flow.ergebnis, t = texte(), was = r.n + ' Dokumente' + (r.foto ? ' + Foto' : '');
    return '<div class="anmelden">' + (r.gesendet
      ? '<div class="fertig-zeichen gruen">' + ICON.haken + '</div><h1>Gesendet</h1><div class="fertig-zeit">um ' + r.uhr + ' Uhr · ' + was + '</div>'
      : '<div class="fertig-zeichen gelb">' + ICON.uhr + '</div><h1>Gespeichert – noch nicht gesendet</h1><div class="fertig-zeit">erfasst um ' + r.uhr + ' Uhr · ' + was + '</div>' +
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

  // ── Fotos (seit 2.5): Porträt im Hochformat 3:4, höchstens 3 MB ──
  // Seit 2.7.1: bis 1800 × 2400 Pixel (statt 1200 × 1600) und kaum komprimiert, damit Ausweis und Web scharf werden
  const FOTO_H = 2400, FOTO_MAX = 3 * 1024 * 1024, FOTO_QUALITAET = [0.92, 0.88, 0.82, 0.75];
  const K = { id: null, quelle: null, facing: 'environment', stream: null, bild: null, fehler: '', ausloesend: false };
  const kameraOffen = () => !!document.getElementById('kamera');

  // Foto-Schritt nach „Jetzt senden“
  function fotoSchrittHtml() {
    const p = S.flow.person;
    return kopf('Foto', p.vor + ' ' + p.nach, { hilfe: 'foto' }) + '<main class="inhalt">' +
      '<div class="karte foto-schritt"><div class="foto-platz gross">' + ICON.person + '</div>' +
      '<div class="gross">Noch ein Foto von ' + esc(p.vor + ' ' + p.nach) + '</div>' +
      '<div class="klein">Hochformat, gut ausgeleuchtet, Blick in die Kamera. Das Foto wird gemeinsam mit den Unterlagen gesendet.</div></div>' +
      '<div class="knopfspalte"><button class="knopf haupt breit" data-act="foto-jetzt">' + ICON.kamera + 'Foto jetzt machen</button>' +
      '<button class="knopf breit leise" data-act="foto-spaeter">' + ICON.uhr + 'Später – Person wartet</button></div>' +
      '<div class="klein" style="text-align:center">Die Unterlagen sind am Tablet gespeichert. Ohne Foto werden sie nicht gesendet.</div></main>';
  }
  // Umriss im Sucher: Kopf-Oval und Schultern gestrichelt, Ecken als Rahmen
  // Seit 2.9.0 (Entwurf 1, 14.12.2026): kleiner und höher – Kopf ca. 34 % der Bildhöhe, Oberkörper bis zur Brust
  function umrissSvg() {
    return '<svg class="umriss" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">' +
      '<g fill="none" stroke="#fff" stroke-width="3.5" stroke-dasharray="13 9" stroke-linecap="round"><ellipse cx="150" cy="118" rx="52" ry="68"/>' +
      '<path d="M34 330 Q40 244 150 226 Q260 244 266 330"/></g>' +
      '<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M12 42V12H42M258 12H288V42M12 358V388H42M258 388H288V358"/></g></svg>';
  }
  function kameraHtml() {
    const e = S.queue.find((x) => x.id === K.id), wer = e ? e.person.vor + ' ' + e.person.nach : '';
    let h = '<div class="kamera-kopf"><div class="k-titel">Foto: ' + esc(wer) + '</div>' +
      '<button class="knopf-rund" data-act="hilfe" data-bereich="kamera" aria-label="Hilfe">?</button></div><div class="sucher" id="k-sucher">';
    if (K.bild) {
      h += '<div class="sucher-rahmen" id="k-rahmen"><img id="k-bild" src="' + K.bild.url + '" alt="Foto von ' + esc(wer) + '"></div>' +
        '<div class="sucher-tipp" id="k-tipp">Passt das Foto? Gesicht gut erkennbar, nicht verwackelt.</div></div>' +
        '<div class="kamera-fuss"><button class="knopf" data-act="foto-nochmal">' + ICON.nochmal + 'Nochmal</button>' +
        '<button class="knopf haupt" data-act="foto-passt">' + ICON.haken + 'Passt</button></div>';
    } else if (K.fehler) {
      h += '<div class="kamera-fehler"><div class="fett">Die Kamera lässt sich nicht öffnen.</div><div>' + esc(K.fehler) + '</div>' +
        '<div>In Chrome links neben der Adresse auf das Symbol tippen → Berechtigungen → Kamera erlauben. Oder die Kamera-App verwenden:</div>' +
        '<label class="knopf haupt">' + ICON.kamera + 'Mit Kamera-App fotografieren<input type="file" accept="image/*" capture="environment" id="k-datei" hidden></label>' +
        '<button class="knopf" data-act="kamera-neu">Nochmal versuchen</button></div></div>' +
        '<div class="kamera-fuss"><button class="knopf" data-act="kamera-zu">' + ICON.kreuz + 'Abbrechen</button></div>';
    } else {
      h += '<div class="sucher-rahmen" id="k-rahmen"><video id="k-video" autoplay playsinline muted' + (K.facing === 'user' ? ' class="spiegel"' : '') + '></video>' + umrissSvg() + '</div>' +
        '<div class="sucher-tipp" id="k-tipp">Kopf ins Oval, Schultern auf die Linie</div></div>' +
        '<div class="kamera-fuss"><button class="knopf-rund" data-act="kamera-zu" aria-label="Abbrechen">' + ICON.kreuz + '</button>' +
        '<button class="ausloeser" data-act="ausloesen" id="k-ausl" aria-label="Foto machen" disabled></button>' +
        '<button class="knopf-rund" data-act="kamera-wechseln" aria-label="Kamera wechseln">' + ICON.wechseln + '</button></div>';
    }
    return h;
  }
  // Rahmen 3:4 so groß wie möglich in den Sucher einpassen
  function rahmenEinpassen() {
    const s = document.getElementById('k-sucher'), r = document.getElementById('k-rahmen'), t = document.getElementById('k-tipp');
    if (!s || !r) return;
    const bw = s.clientWidth - 16, bh = s.clientHeight - (t ? t.offsetHeight + 14 : 0) - 8;
    const w = Math.max(120, Math.floor(Math.min(bw, bh * 0.75)));
    r.style.width = w + 'px'; r.style.height = Math.round(w * 4 / 3) + 'px';
  }
  function kameraStopp() {
    if (K.stream) { K.stream.getTracks().forEach((t) => t.stop()); K.stream = null; }
  }
  function kameraZeichnen() {
    let el = document.getElementById('kamera');
    if (!el) {
      el = document.createElement('div'); el.id = 'kamera'; el.className = 'kamera';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Kamera');
      document.body.appendChild(el); document.body.style.overflow = 'hidden';
    }
    el.innerHTML = kameraHtml();
    rahmenEinpassen();
  }
  async function kameraOeffnen(id, quelle) {
    if (!S.queue.some((x) => x.id === id && x.fotoWartet)) { hinweis('Diese Person wartet nicht mehr auf ein Foto.'); render(); return; }
    K.id = id; K.quelle = quelle; K.bild = null; K.fehler = '';
    await kameraStarten();
  }
  async function kameraStarten() {
    kameraStopp(); K.bild = null; K.fehler = ''; K.ausloesend = false;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) K.fehler = 'Dieser Browser erlaubt keinen Zugriff auf die Kamera.';
    kameraZeichnen();
    if (K.fehler) return;
    try {
      // Seit 2.7.1: Vorschau im Format 4:3 und möglichst hoch aufgelöst (das eigentliche Foto kommt aus takePhoto, siehe fotoInVollerAufloesung)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: false,
        video: { facingMode: { ideal: K.facing }, width: { ideal: 2560 }, height: { ideal: 1920 }, aspectRatio: { ideal: 4 / 3 } } });
      const v = document.getElementById('k-video');
      if (!v || !kameraOffen()) { stream.getTracks().forEach((t) => t.stop()); return; }
      K.stream = stream; v.srcObject = stream;
      v.onloadedmetadata = () => { const b = document.getElementById('k-ausl'); if (b) b.disabled = false; };
      await v.play().catch(() => {});
    } catch (err) {
      K.fehler = err && err.name === 'NotAllowedError' ? 'Der Zugriff auf die Kamera wurde nicht erlaubt.' : 'Keine Kamera gefunden oder sie ist gerade belegt.';
      kameraZeichnen();
    }
  }
  function kameraZu() {
    kameraStopp();
    const el = document.getElementById('kamera'); if (el) el.remove();
    document.body.style.overflow = '';
    K.bild = null; K.fehler = ''; K.ausloesend = false;
  }
  // Ausschnitt 3:4 aus der Mitte (wie im Sucher), JPG höchstens 3 MB.
  // verh = Seitenverhältnis der Vorschau: Ein echtes Foto zeigt oft mehr als die Vorschau (z. B. 4:3 statt 16:9) –
  // dann zuerst auf den Bildausschnitt der Vorschau zuschneiden, damit das Foto genau dem Sucher entspricht.
  function fotoAusBild(q, qw, qh, verh) {
    let bx = 0, by = 0, bw = qw, bh = qh;
    if (verh && Math.abs(qw / qh - verh) > 0.01) {
      if (qw / qh > verh) { bw = qh * verh; bx = (qw - bw) / 2; } else { bh = qw / verh; by = (qh - bh) / 2; }
    }
    let sw = bw, sh = bw * 4 / 3;
    if (sh > bh) { sh = bh; sw = bh * 3 / 4; }
    const sx = bx + (bw - sw) / 2, sy = by + (bh - sh) / 2;
    let h = Math.min(FOTO_H, Math.round(sh)), w = Math.round(h * 3 / 4);
    for (let runde = 0; runde < 6; runde++) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.drawImage(q, sx, sy, sw, sh, 0, 0, w, h);
      for (const qual of FOTO_QUALITAET) {
        const url = c.toDataURL('image/jpeg', qual), b64 = url.slice(url.indexOf(',') + 1), groesse = Math.floor(b64.length * 3 / 4);
        if (groesse <= FOTO_MAX) return { url: url, b64: b64, w: w, h: h, groesse: groesse };
      }
      w = Math.round(w * 0.85); h = Math.round(h * 0.85);
    }
    throw new Error('Foto zu groß');
  }
  const mitZeitlimit = (p, ms) => Promise.race([p, new Promise((ok, nein) => setTimeout(() => nein(new Error('Zeitüberschreitung')), ms))]);
  // Seit 2.7.1: echtes Foto mit der vollen Auflösung der Kamera (Chrome: ImageCapture.takePhoto).
  // Liefert null, wenn das nicht geht oder nicht besser ist – dann wird wie bisher das Bild aus der Vorschau genommen.
  async function fotoInVollerAufloesung(v) {
    const track = K.stream && K.stream.getVideoTracks()[0];
    if (!track || typeof ImageCapture === 'undefined' || typeof createImageBitmap === 'undefined') return null;
    try {
      const ic = new ImageCapture(track), opt = {};
      try {
        const c = await mitZeitlimit(ic.getPhotoCapabilities(), 3000);
        if (c.imageWidth && c.imageWidth.max) opt.imageWidth = c.imageWidth.max;
        if (c.imageHeight && c.imageHeight.max) opt.imageHeight = c.imageHeight.max;
        if (c.fillLightMode && c.fillLightMode.indexOf('off') >= 0) opt.fillLightMode = 'off'; // kein Blitz ins Gesicht
      } catch (e) { /* ohne Angaben fotografieren */ }
      let blob;
      try { blob = await mitZeitlimit(ic.takePhoto(opt), 8000); } catch (e) { blob = await mitZeitlimit(ic.takePhoto(), 8000); }
      const bmp = await createImageBitmap(blob);
      // Hoch-/Querformat muss zur Vorschau passen, und das Foto muss mehr Pixel haben als die Vorschau
      const passt = (bmp.width >= bmp.height) === (v.videoWidth >= v.videoHeight) && bmp.width * bmp.height > v.videoWidth * v.videoHeight;
      if (!passt) { if (bmp.close) bmp.close(); return null; }
      return bmp;
    } catch (e) { return null; }
  }
  async function ausloesen() {
    const v = document.getElementById('k-video');
    if (!v || !v.videoWidth) { hinweis('Die Kamera ist noch nicht bereit.'); return; }
    if (K.ausloesend) return;
    K.ausloesend = true;
    const b = document.getElementById('k-ausl'), t = document.getElementById('k-tipp');
    if (b) b.disabled = true;
    if (t) t.textContent = 'Foto wird gemacht – bitte ruhig halten …';
    try {
      const verh = v.videoWidth / v.videoHeight, bmp = await fotoInVollerAufloesung(v);
      if (!kameraOffen() || !K.ausloesend) { if (bmp && bmp.close) bmp.close(); return; } // inzwischen abgebrochen
      if (bmp) { K.bild = fotoAusBild(bmp, bmp.width, bmp.height, verh); K.bild.quelle = 'foto'; if (bmp.close) bmp.close(); }
      else { K.bild = fotoAusBild(v, v.videoWidth, v.videoHeight); K.bild.quelle = 'vorschau'; }
    } catch (e) {
      hinweis('Das Foto konnte nicht erstellt werden.');
      if (b) b.disabled = false;
      if (t) t.textContent = 'Kopf ins Oval, Schultern auf die Linie';
      return;
    } finally { K.ausloesend = false; }
    kameraStopp(); kameraZeichnen();
  }
  // Ersatzweg: Foto aus der Kamera-App des Tablets
  function fotoAusDatei(datei) {
    if (!datei) return;
    const url = URL.createObjectURL(datei), img = new Image();
    img.onload = () => {
      try { K.bild = fotoAusBild(img, img.naturalWidth, img.naturalHeight); K.bild.quelle = 'datei'; K.fehler = ''; kameraZeichnen(); }
      catch (e) { hinweis('Das Foto konnte nicht verarbeitet werden.'); }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => { URL.revokeObjectURL(url); hinweis('Das Foto konnte nicht geöffnet werden.'); };
    img.src = url;
  }
  async function fotoUebernehmen() {
    const e = S.queue.find((x) => x.id === K.id);
    if (!e || !K.bild) { kameraZu(); render(); return; }
    e.foto = { b64: K.bild.b64, w: K.bild.w, h: K.bild.h, groesse: K.bild.groesse, um: Date.now() };
    e.fotoWartet = false; e.ohneFoto = false;
    await steckbriefAnhaengen(e);
    await qSpeichern(e);
    const quelle = K.quelle, wer = e.person.vor + ' ' + e.person.nach;
    kameraZu();
    // Seit 2.8.1: „Jetzt senden“ mit Foto – sofort zurück zur Startseite, gesendet wird im Hintergrund (wie „Speichern – nächste Person“)
    if (quelle === 'jetzt' && S.flow && S.flow.eintrag === e.id) {
      zuruecksetzen();
      toast(texte().abschluss + ' ' + wer + ': Unterlagen und Foto ' + (navigator.onLine ? 'werden im Hintergrund gesendet.' : 'werden gesendet, sobald Internet da ist.'), { ms: 6000 });
      if (navigator.onLine) senden();
      return;
    }
    toast('Foto gespeichert: ' + wer + '. Wird mit den Unterlagen gesendet.');
    if (route() === 'fotos' && !fotoFehlt().length) history.replaceState(null, '', location.pathname + '#/start');
    render();
    if (navigator.onLine) senden();
  }
  window.addEventListener('resize', () => { if (kameraOffen()) rahmenEinpassen(); });
  document.addEventListener('change', (e) => { if (e.target.id === 'k-datei') fotoAusDatei(e.target.files && e.target.files[0]); });
  // Seit 2.7: „Im Steckbrief als“ nur bei Praktikum Ja und Steckbrief Ja
  document.addEventListener('change', (e) => {
    if (['praktikum', 'steckbrief'].indexOf(e.target.name) < 0 || !e.target.form) return;
    const f = e.target.form, w = f.querySelector('.vol-wahl');
    if (w) w.hidden = !(f.querySelector('input[name=praktikum][value=ja]:checked') && f.querySelector('input[name=steckbrief][value=ja]:checked'));
  });

  // ── Steckbrief für das Team (seit 2.6; bis 2.11 nur im Testmodus, seit 2.12.0 immer) ──
  // Adresse, Beruf und Steckbrief-Frage sind seit 2.12.0 immer da
  const zusatzAn = () => true;
  function adresseFelder(p) {
    const w = (k) => esc(p[k] || '');
    return '<div class="zusatz-block">' +
      '<div class="felder-adr"><label class="feld">PLZ<input name="plz" inputmode="numeric" maxlength="5" autocomplete="off" value="' + w('plz') + '"></label>' +
      '<label class="feld">Ort<input name="ort" autocapitalize="words" autocomplete="off" value="' + w('ort') + '"></label></div>' +
      '<div class="felder-adr zwei"><label class="feld">Straße<input name="strasse" autocapitalize="words" autocomplete="off" value="' + w('strasse') + '"></label>' +
      '<label class="feld">Haus-Nr.<input name="hausnr" maxlength="12" autocomplete="off" value="' + w('hausnr') + '"></label></div>' +
      '<label class="feld">Beruf<input name="beruf" maxlength="60" autocapitalize="sentences" autocomplete="off" placeholder="Schülerin, Tischler, Pflegerin …" value="' + w('beruf') + '"></label>' +
      '<div class="klein">Adresse und Beruf werden gedruckt ins Personaldatenblatt eingetragen. Auf den Steckbrief kommen nur Beruf und Ort.</div></div>';
  }
  function steckbriefFelder(p) {
    const k = (v, t) => '<label class="wahlknopf ' + v + '"><input type="radio" name="steckbrief" value="' + v + '"' +
      ((p.steckbrief === true && v === 'ja') || (p.steckbrief === false && v === 'nein') ? ' checked' : '') + '><span>' + t + '</span></label>';
    return '<div class="zusatz-block">' +
      '<fieldset class="feld wahlfeld sb-wahl"><legend>Darf ein Steckbrief mit Foto in die WhatsApp-Gruppe der Ortsstelle?</legend><div class="wahl2">' + k('ja', 'Ja') + k('nein', 'Nein') + '</div></fieldset>' +
      '<fieldset class="feld wahlfeld vol-wahl"' + (p.praktikum === true && p.steckbrief === true ? '' : ' hidden') + '><legend>Im Steckbrief als</legend><div class="wahl2">' +
        ['volontaer', 'volontaerin'].map((v) => '<label class="wahlknopf neutral"><input type="radio" name="vol" value="' + v + '"' + (p.vol === v ? ' checked' : '') + '><span>' + (v === 'volontaer' ? 'Volontär' : 'Volontärin') + '</span></label>').join('') + '</div></fieldset>' +
      '<div class="klein">Name, Alter, Beruf, Wohnort und Foto – damit dich die Kolleginnen und Kollegen kennenlernen. Keine Adresse, keine Telefonnummer.</div>' +
      '<label class="feld">Hobbys <span class="klein">(freiwillig)</span><input name="hobbys" maxlength="80" autocomplete="off" value="' + esc(p.hobbys || '') + '"></label>' +
      '<label class="feld">Darum bin ich dabei <span class="klein">(freiwillig, ein Satz)</span><input name="warum" maxlength="120" autocomplete="off" value="' + esc(p.warum || '') + '"></label></div>';
  }

  // Textbausteine: Auswahl je Person fest (aus der Vorgangsnummer), damit nicht jeder Steckbrief gleich klingt.
  // Ohne er/sie – nur mit dem Vornamen. **…** = fett.
  const SB_TEXT = {
    gruss: ['Herzlich willkommen, {v}!', 'Schön, dass du da bist, {v}!', 'Willkommen im Team, {v}!', 'Servus und willkommen, {v}!', 'Neu bei uns: {v}!'],
    // {vol} = „Volontär“ oder „Volontärin“ (Auswahl bei den Angaben, seit 2.7)
    ja: ['{v} verstärkt ab {m} unsere Ortsstelle Seiersberg und startet **als {vol}** in den Rettungsdienst.',
      'Ab {m} ist {v} neu in unserer Ortsstelle Seiersberg und lernt **als {vol}** alles, um bald selbst im Rettungsdienst mitzufahren.',
      'Neu an Bord: {v} startet ab {m} **als {vol}** bei uns in Seiersberg und lernt den Rettungsdienst von Grund auf kennen.',
      '{v} ist ab {m} **als {vol}** in der Ortsstelle Seiersberg dabei – der erste Schritt in Richtung Rettungsdienst.',
      'Ab {m} sammelt {v} **als {vol}** in Seiersberg die ersten Erfahrungen im Rettungsdienst.'],
    nein: ['Ab {m} ist {v} Teil unseres **Teams** in der Ortsstelle Seiersberg.',
      '{v} unterstützt ab {m} unsere Ortsstelle Seiersberg als Teil des **Teams**.',
      'Neu an Bord: Ab {m} verstärkt {v} unser **Team** in Seiersberg.',
      'Seit {m} gehört {v} zu unserem **Team** in der Ortsstelle Seiersberg.'],
    mitte: ['', 'Die ersten gemeinsamen Dienste sind eine gute Gelegenheit, sich kennenzulernen.', 'Neue Gesichter bringen frischen Schwung auf die Ortsstelle.',
      'Gerade am Anfang hilft jeder Tipp und jede offene Tür.', 'Die ganze Ortsstelle freut sich über die Verstärkung.', ''],
    schluss: ['Wenn ihr {v} im Dienst trefft: **Sagt Hallo und nehmt {v} gut im Team auf!**',
      'Sprecht {v} beim nächsten gemeinsamen Dienst an – **wir freuen uns auf die Zusammenarbeit!**',
      '**Wir wünschen {v} einen guten Start** und viele schöne Momente bei uns im Team.',
      'Wer gerade auf der Ortsstelle ist: **Heißt {v} herzlich willkommen!**',
      'Ein Lächeln und ein kurzes Hallo helfen beim Ankommen – **danke, dass ihr {v} gut aufnehmt!**']
  };
  const volText = (p) => (p.vol === 'volontaerin' ? 'Volontärin' : p.vol === 'volontaer' ? 'Volontär' : 'Volontär/in');
  const MONATE = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function sbTexte(e) {
    const p = e.person, key = String(e.vorgang || e.id || p.vor);
    let h = 7; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    const wahl = (liste, n) => liste[(h >>> (n * 4)) % liste.length];
    const d = new Date(e.t || Date.now()), m = MONATE[d.getMonth()] + ' ' + d.getFullYear();
    const fuell = (t) => t.split('{vol}').join(volText(p)).split('{v}').join(p.vor).split('{m}').join(m);
    const absaetze = [fuell(wahl(p.praktikum ? SB_TEXT.ja : SB_TEXT.nein, 1)), fuell(wahl(SB_TEXT.mitte, 2)), fuell(wahl(SB_TEXT.schluss, 3))].filter(Boolean);
    return { gruss: fuell(wahl(SB_TEXT.gruss, 0)), absaetze: absaetze, monat: m };
  }
  // Schriften (Dunant aus dem Drive-Ordner „Schriftart“); ohne Schriften: Standardschrift des Tablets
  const SB_FONT = { r: 'SB-Regular', l: 'SB-Light', m: 'SB-Medium', b: 'SB-Bold' };
  let sbSchriften = null;
  function sbSchriftenLaden() {
    if (sbSchriften) return sbSchriften;
    sbSchriften = (async () => {
      const s = (S.vorlagen && S.vorlagen.schriften) || {}, ok = {};
      for (const [k, re] of [['r', /regular/i], ['l', /light/i], ['m', /medium/i], ['b', /bold/i]]) {
        const name = Object.keys(s).find((n) => re.test(n));
        if (!name || typeof FontFace === 'undefined') continue;
        try { const f = new FontFace(SB_FONT[k], s[name].bytes); await f.load(); document.fonts.add(f); ok[k] = true; } catch (err) { /* dann Standardschrift */ }
      }
      return ok;
    })();
    return sbSchriften;
  }
  const bildLaden = (src) => new Promise((ok, nein) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => nein(new Error('Bild nicht ladbar')); i.src = src; });
  // Seit 2.11.0: zuerst als PDF mit echtem Text (steckbriefTextPdf), nur wenn das scheitert wie bisher als Bild-PDF
  async function steckbriefBauen(e) {
    try { return await steckbriefTextPdf(e); } catch (err) { melden('Steckbrief (Text-PDF, weiter als Bild)', err, e.person); return steckbriefBildPdf(e); }
  }
  // Schriften-Bibliothek fontkit (lib/fontkit.umd.min.js) erst laden, wenn ein Steckbrief entsteht – kostet sonst nichts
  let fontkitP = null;
  function fontkitLaden() {
    if (window.fontkit) return Promise.resolve(window.fontkit);
    if (!fontkitP) fontkitP = new Promise((ok, nein) => {
      const s = document.createElement('script'); s.src = 'lib/fontkit.umd.min.js';
      s.onload = () => (window.fontkit ? ok(window.fontkit) : nein(new Error('fontkit fehlt')));
      s.onerror = () => { fontkitP = null; nein(new Error('fontkit nicht ladbar')); };
      document.head.appendChild(s);
    });
    return fontkitP;
  }
  // Seit 2.11.0: Steckbrief als PDF mit echtem Text (gleiches Layout wie das Bild-PDF). Dunant wird eingebettet; ohne Dunant
  // Helvetica. Foto auf 300 dpi verkleinert (60 × 80 mm), Logo als Bild. Fehler → Bild-PDF (steckbriefBildPdf).
  async function steckbriefTextPdf(e) {
    const L2 = window.PDFLib, doc = await L2.PDFDocument.create();
    const MM = 72 / 25.4, W = 595.28, H = 841.89, ROT = '#B70E0C';
    const sch = (S.vorlagen && S.vorlagen.schriften) || {}, roh = {};
    [['r', /regular/i], ['l', /light/i], ['m', /medium/i], ['b', /bold/i]].forEach(([k, re]) => { const n = Object.keys(sch).find((x) => re.test(x)); if (n) roh[k] = { bytes: sch[n].bytes, name: n }; });
    const F = {};
    if (Object.keys(roh).length) {
      doc.registerFontkit(await fontkitLaden());
      // OTF (CFF) nicht verkleinern – das Teilsetzen ist dort unzuverlässig; TTF schon
      for (const k of Object.keys(roh)) F[k] = await doc.embedFont(roh[k].bytes, { subset: !/\.otf$/i.test(roh[k].name) });
    }
    const std = { r: L2.StandardFonts.Helvetica, l: L2.StandardFonts.Helvetica, m: L2.StandardFonts.HelveticaBold, b: L2.StandardFonts.HelveticaBold };
    for (const k of ['r', 'l', 'm', 'b']) if (!F[k]) F[k] = await doc.embedFont(std[k]);
    const page = doc.addPage([W, H]);
    const farbe = (h) => L2.rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
    let akt = { f: F.r, pt: 12, c: '#1a1a1a', sp: 0 };
    const setz = (k, pt, c, abstand) => { akt = { f: F[k], pt: pt, c: c || '#1a1a1a', sp: (abstand || 0) * 0.48 }; };
    // Zeichen, die die Schrift nicht kennt (nur bei Helvetica möglich), durch die Grundform ersetzen
    const sicher = (t) => { try { akt.f.widthOfTextAtSize(t, 10); return t; } catch (x) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\xFF„“”–‚‘’…]/g, '?'); } };
    const breite = (t) => { t = sicher(t); return akt.f.widthOfTextAtSize(t, akt.pt) + akt.sp * t.length; };
    const text = (t, x0, y, rechts) => {
      t = sicher(t); const xx = rechts ? x0 - breite(t) : x0;
      if (akt.sp) page.pushOperators(L2.setCharacterSpacing(akt.sp));
      page.drawText(t, { x: xx, y: H - y, size: akt.pt, font: akt.f, color: farbe(akt.c) });
      if (akt.sp) page.pushOperators(L2.setCharacterSpacing(0));
    };
    const balken = (x0, y, w, h, c) => page.drawRectangle({ x: x0, y: H - y - h, width: w, height: h, color: farbe(c) });
    // Fließtext mit **fett**, Zeilenumbruch nach Breite (wie im Bild-PDF)
    const absatz = (inhalt, x0, y, b, pt, c) => {
      const teile = []; inhalt.split('**').forEach((s, i) => s.split(/(\s+)/).forEach((w) => { if (w) teile.push({ t: w, b: i % 2 === 1 }); }));
      let zeile = [], zb = 0;
      const raus = () => { while (zeile.length && /^\s+$/.test(zeile[zeile.length - 1].t)) zeile.pop(); let xx = x0; zeile.forEach((w) => { setz(w.b ? 'b' : 'r', pt, c); if (!/^\s+$/.test(w.t)) text(w.t, xx, y); xx += breite(w.t.replace(/\s+/g, ' ')); }); y += pt * 1.5; zeile = []; zb = 0; };
      teile.forEach((w) => {
        setz(w.b ? 'b' : 'r', pt, c); const wb = breite(w.t.replace(/\s+/g, ' '));
        if (/^\s+$/.test(w.t)) { if (zeile.length) { zeile.push(w); zb += wb; } return; }
        if (zb + wb > b && zeile.length) raus();
        zeile.push(w); zb += wb;
      });
      if (zeile.length) raus();
      return y;
    };
    const p = e.person, t = sbTexte(e), L = 25 * MM, B = 160 * MM;
    // Titel im Rahmen
    page.drawRectangle({ x: L, y: H - 53 * MM, width: B, height: 31 * MM, borderColor: farbe('#1a1a1a'), borderWidth: 0.6 });
    setz('b', 26, ROT, 1); text('STECKBRIEF', L + 8 * MM, 37 * MM);
    const name = (p.vor + ' ' + p.nach).toUpperCase(); let pt = 26;
    setz('l', pt, ROT, 2); while (pt > 12 && breite(name) > B - 16 * MM) { pt -= 1; setz('l', pt, ROT, 2); }
    text(name, L + 8 * MM, 48.5 * MM);
    setz('r', 11, '#808080'); text(String(e.erfasst || heute()).slice(0, 10) + '  |  Ortsstelle Seiersberg', L + B, 59 * MM, true);
    // Foto (auf 300 dpi verkleinert) und Eckdaten
    const oben = 67 * MM; let tx = L, tb = B, fotoUnten = oben;
    if (e.foto && e.foto.b64) {
      const img = await bildLaden('data:image/jpeg;base64,' + e.foto.b64);
      const c = document.createElement('canvas'), fw = Math.min(709, img.naturalWidth), fh = Math.round(fw * 4 / 3);
      c.width = fw; c.height = fh; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, fw, fh);
      const jpg = await doc.embedJpg(c.toDataURL('image/jpeg', 0.9).split(',')[1]);
      page.drawImage(jpg, { x: L, y: H - oben - 80 * MM, width: 60 * MM, height: 80 * MM });
      fotoUnten = oben + 80 * MM; tx = L + 69 * MM; tb = B - 69 * MM;
    }
    const fakten = [['ALTER', alter(p.geb) + ' Jahre'], ['BERUF', p.beruf || '–'], ['WOHNORT', p.ort || '–'], ['BEI UNS SEIT', t.monat]];
    let y = oben;
    fakten.forEach(([k, v]) => {
      setz('m', 10.5, ROT, 1); text(k, tx, y + 7.2 * MM);
      const yEnde = absatz(String(v), tx + 34 * MM, y + 7.2 * MM, tb - 34 * MM, 12);
      y = Math.max(y + 11 * MM, yEnde - 12 * 1.5 + 4.4 * MM);
      balken(tx, y, tb, 0.5, '#DDDDDD');
    });
    // Begrüßung und Text
    y = Math.max(y, fotoUnten) + 15 * MM;
    setz('b', 17, ROT); text(t.gruss, L, y); y += 9 * MM;
    t.absaetze.forEach((a, i) => { y = absatz(a, L, y, B, 12); if (i < t.absaetze.length - 1) y += 3.5 * MM; });
    if (p.hobbys || p.warum) {
      y += 6 * MM; const top = y - 6 * MM;
      setz('m', 10, ROT, 1); text('ÜBER ' + p.vor.toUpperCase(), L + 5 * MM, y); y += 7 * MM;
      if (p.hobbys) y = absatz('**Hobbys:** ' + p.hobbys, L + 5 * MM, y, B - 5 * MM, 12);
      if (p.warum) y = absatz('**Darum bin ich dabei:** „' + p.warum.replace(/^[„“"]+|[“”"]+$/g, '') + '“', L + 5 * MM, y, B - 5 * MM, 12);
      balken(L, top, 1.2 * MM, y - top - 3 * MM, ROT);
    }
    // Fuß: Logo und rotes Band
    if (S.vorlagen && S.vorlagen.logo) {
      try {
        const d = S.vorlagen.logo.data, b64 = d.split(',')[1];
        const lg = /^data:image\/png/i.test(d) ? await doc.embedPng(b64) : /^data:image\/jpe?g/i.test(d) ? await doc.embedJpg(b64)
          : await (async () => { const i = await bildLaden(d), c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return doc.embedPng(c.toDataURL('image/png').split(',')[1]); })();
        const lw = 62 * MM, lh = lw * lg.height / lg.width;
        page.drawImage(lg, { x: W - 18 * MM - lw, y: 14 * MM, width: lw, height: lh });
      } catch (err) { /* ohne Logo */ }
    }
    balken(0, H - 12.5 * MM, W, 6.5 * MM, ROT);
    setz('b', 7.5, '#FFFFFF', 1); text('ROTES KREUZ GRAZ-UMGEBUNG  |  ORTSSTELLE SEIERSBERG  |  WWW.ST.ROTESKREUZ.AT', L, H - 8.2 * MM);
    doc.setTitle('Steckbrief ' + p.vor + ' ' + p.nach); doc.setCreator('Unterlagen-App RK Seiersberg ' + APP_VERSION); doc.setProducer('Unterlagen-App RK Seiersberg');
    return doc.saveAsBase64();
  }
  // Bis 2.10: Steckbrief als Bild gezeichnet (A4, Layout wie Infoblatt-Vorlage des RK), seit 2.9.0 mit 300 dpi. Seit 2.11.0 nur noch Ersatzweg
  async function steckbriefBildPdf(e) {
    const ok = await sbSchriftenLaden();
    const DPI = 300, P = DPI / 72, MM = DPI / 25.4, W = Math.round(210 * MM), H = Math.round(297 * MM), ROT = '#B70E0C';
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';
    const setz = (k, pt, farbe, abstand) => {
      x.font = ok[k] ? (pt * P) + 'px "' + SB_FONT[k] + '"' : { l: 300, r: 400, m: 500, b: 700 }[k] + ' ' + (pt * P) + 'px sans-serif';
      x.fillStyle = farbe || '#1a1a1a'; try { x.letterSpacing = ((abstand || 0) * DPI / 150) + 'px'; } catch (err) { /* alte Browser */ }
    };
    // Fließtext mit **fett**, Zeilenumbruch nach Breite
    const absatz = (text, x0, y, breite, pt, farbe) => {
      const teile = []; text.split('**').forEach((t, i) => t.split(/(\s+)/).forEach((w) => { if (w) teile.push({ t: w, b: i % 2 === 1 }); }));
      let zeile = [], zb = 0;
      const raus = () => { while (zeile.length && /^\s+$/.test(zeile[zeile.length - 1].t)) zeile.pop(); let xx = x0; zeile.forEach((w) => { setz(w.b ? 'b' : 'r', pt, farbe); x.fillText(w.t, xx, y); xx += x.measureText(w.t).width; }); y += pt * 1.5 * P; zeile = []; zb = 0; };
      teile.forEach((w) => {
        setz(w.b ? 'b' : 'r', pt, farbe); const wb = x.measureText(w.t).width;
        if (/^\s+$/.test(w.t)) { if (zeile.length) { zeile.push(w); zb += wb; } return; }
        if (zb + wb > breite && zeile.length) raus();
        zeile.push(w); zb += wb;
      });
      if (zeile.length) raus();
      return y;
    };
    const p = e.person, t = sbTexte(e), L = 25 * MM, B = 160 * MM;
    // Titel im Rahmen
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 0.6 * P; x.strokeRect(L, 22 * MM, B, 31 * MM);
    setz('b', 26, ROT, 1); x.fillText('STECKBRIEF', L + 8 * MM, 37 * MM);
    const name = (p.vor + ' ' + p.nach).toUpperCase(); let pt = 26;
    setz('l', pt, ROT, 2); while (pt > 12 && x.measureText(name).width > B - 16 * MM) { pt -= 1; setz('l', pt, ROT, 2); }
    x.fillText(name, L + 8 * MM, 48.5 * MM);
    setz('r', 11, '#808080'); x.textAlign = 'right'; x.fillText(String(e.erfasst || heute()).slice(0, 10) + '  |  Ortsstelle Seiersberg', L + B, 59 * MM); x.textAlign = 'left';
    // Foto und Eckdaten
    const oben = 67 * MM; let tx = L, tb = B, fotoUnten = oben;
    if (e.foto && e.foto.b64) {
      const img = await bildLaden('data:image/jpeg;base64,' + e.foto.b64);
      x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(img, L, oben, 60 * MM, 80 * MM); fotoUnten = oben + 80 * MM; tx = L + 69 * MM; tb = B - 69 * MM;
    }
    const fakten = [['ALTER', alter(p.geb) + ' Jahre'], ['BERUF', p.beruf || '–'], ['WOHNORT', p.ort || '–'], ['BEI UNS SEIT', t.monat]];
    let y = oben;
    fakten.forEach(([k, v]) => {
      setz('m', 10.5, ROT, 1); x.fillText(k, tx, y + 7.2 * MM);
      const yEnde = absatz(String(v), tx + 34 * MM, y + 7.2 * MM, tb - 34 * MM, 12);
      y = Math.max(y + 11 * MM, yEnde - 12 * 1.5 * P + 4.4 * MM);
      x.fillStyle = '#DDDDDD'; x.fillRect(tx, y, tb, Math.max(1, 0.5 * P));
    });
    // Begrüßung und Text
    y = Math.max(y, fotoUnten) + 15 * MM;
    setz('b', 17, ROT); x.fillText(t.gruss, L, y); y += 9 * MM;
    t.absaetze.forEach((a, i) => { y = absatz(a, L, y, B, 12); if (i < t.absaetze.length - 1) y += 3.5 * MM; });
    // Über …: Hobbys und „Darum bin ich dabei“ (freiwillig)
    if (p.hobbys || p.warum) {
      y += 6 * MM; const top = y - 6 * MM;
      setz('m', 10, ROT, 1); x.fillText('ÜBER ' + p.vor.toUpperCase(), L + 5 * MM, y); y += 7 * MM;
      if (p.hobbys) y = absatz('**Hobbys:** ' + p.hobbys, L + 5 * MM, y, B - 5 * MM, 12);
      if (p.warum) y = absatz('**Darum bin ich dabei:** „' + p.warum.replace(/^[„“"]+|[“”"]+$/g, '') + '“', L + 5 * MM, y, B - 5 * MM, 12);
      x.fillStyle = ROT; x.fillRect(L, top, 1.2 * MM, y - top - 3 * MM);
    }
    // Fuß: Logo und rotes Band
    if (S.vorlagen && S.vorlagen.logo) {
      try { const lg = await bildLaden(S.vorlagen.logo.data), lw = 62 * MM, lh = lw * lg.naturalHeight / lg.naturalWidth; x.drawImage(lg, W - 18 * MM - lw, H - 14 * MM - lh, lw, lh); } catch (err) { /* ohne Logo */ }
    }
    x.fillStyle = ROT; x.fillRect(0, H - 12.5 * MM, W, 6.5 * MM);
    setz('b', 7.5, '#FFFFFF', 1); x.fillText('ROTES KREUZ GRAZ-UMGEBUNG  |  ORTSSTELLE SEIERSBERG  |  WWW.ST.ROTESKREUZ.AT', L, H - 8.2 * MM);
    // Als PDF (eine Seite A4)
    const url = c.toDataURL('image/jpeg', 0.9), L2 = window.PDFLib, doc = await L2.PDFDocument.create();
    const bild = await doc.embedJpg(url.slice(url.indexOf(',') + 1));
    doc.addPage([595.28, 841.89]).drawImage(bild, { x: 0, y: 0, width: 595.28, height: 841.89 });
    doc.setTitle('Steckbrief ' + p.vor + ' ' + p.nach); doc.setCreator('Unterlagen-App RK Seiersberg ' + APP_VERSION); doc.setProducer('Unterlagen-App RK Seiersberg');
    return doc.saveAsBase64();
  }
  async function steckbriefAnhaengen(e) {
    if (!e || !e.person || e.person.steckbrief !== true || e.steckbrief) return;
    try { e.steckbrief = { b64: await steckbriefBauen(e) }; } catch (err) { melden('Steckbrief', err, e.person); }
  }

  // ── Unterbrochenes Erstgespräch (Entwurf am Tablet) ─────────
  let entwurfTimer = null;
  function entwurfDaten() {
    const fl = S.flow;
    if (!fl || ['fertig', 'foto', 'sendet'].indexOf(fl.ansicht) >= 0) return null; // ab dem Foto-Schritt liegen die Unterlagen schon in der Warteschlange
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
    // Seit 2.6 Adresse und Beruf (seit 2.12.0 immer)
    let zusatz = null;
    if (f.plz) {
      const z = { zusatz: true, plz: f.plz.value.trim(), ort: f.ort.value.trim(), strasse: f.strasse.value.trim(), hausnr: f.hausnr.value.trim(), beruf: f.beruf.value.trim() };
      const fehlt = [['plz', !/^\d{4,5}$/.test(z.plz), 'Bitte die PLZ eingeben (4 oder 5 Ziffern).'], ['ort', !z.ort, 'Bitte den Ort eingeben.'],
        ['strasse', !z.strasse, 'Bitte die Straße eingeben.'], ['hausnr', !z.hausnr, 'Bitte die Hausnummer eingeben.'], ['beruf', !z.beruf, 'Bitte den Beruf eingeben.']].find((x) => x[1]);
      if (fehlt) { fe.textContent = fehlt[2]; f[fehlt[0]].focus(); return null; }
      zusatz = z;
    }
    // Seit 2.5: E-Mail und Telefon sind Pflicht
    const email = (f.email ? f.email.value : '').trim();
    if (!email) { fe.textContent = 'Bitte die E-Mail-Adresse eingeben.'; f.email.focus(); return null; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fe.textContent = 'Die E-Mail-Adresse sieht nicht vollständig aus.'; f.email.focus(); return null; }
    if (!(f.tel ? f.tel.value : '').trim()) { fe.textContent = 'Bitte die Telefonnummer eingeben.'; f.tel.focus(); return null; }
    const tf = telFormat(f.Tel_Land ? f.Tel_Land.value : 'AT', f.tel ? f.tel.value : '');
    if (!tf.ok) { fe.textContent = tf.fehler; f.tel.focus(); return null; }
    const tel = tf.wert;
    const pr = f.querySelector('input[name=praktikum]:checked');
    if (!pr) { fe.textContent = 'Bitte bei „Praktikum (Volontariat)?“ Ja oder Nein antippen.'; const w = f.querySelector('.wahlfeld'); if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' }); return null; }
    if (zusatz) {
      const sb = f.querySelector('input[name=steckbrief]:checked');
      if (!sb) { fe.textContent = 'Bitte beim Steckbrief (WhatsApp-Gruppe) Ja oder Nein antippen.'; const w = f.querySelector('.sb-wahl'); if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' }); return null; }
      zusatz.steckbrief = sb.value === 'ja';
      // Seit 2.7: bei Praktikum und Steckbrief „Volontär“ oder „Volontärin“
      zusatz.vol = '';
      if (zusatz.steckbrief && pr.value === 'ja') {
        const vo = f.querySelector('input[name=vol]:checked');
        if (!vo) { fe.textContent = 'Bitte bei „Im Steckbrief als“ Volontär oder Volontärin antippen.'; const w = f.querySelector('.vol-wahl'); if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' }); return null; }
        zusatz.vol = vo.value;
      }
      zusatz.hobbys = (f.hobbys ? f.hobbys.value : '').trim().slice(0, 80);
      zusatz.warum = (f.warum ? f.warum.value : '').trim().slice(0, 120);
    }
    return Object.assign({ vor: vor, nach: nach, geb: geb, email: email, tel: tel, praktikum: pr.value === 'ja' }, zusatz || {});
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
    'fwko-nochmal': () => { if (!navigator.onLine) { hinweis('Dafür wird Internet benötigt.'); return; } if (S.fwkoLaeuft || (S.fwkoWiederAb || 0) > Date.now()) return; fwkoAbrufen(true); },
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
    'tel-land-auf': () => { const l = document.getElementById('tel-liste'); if (l) l.hidden = !l.hidden; },
    'tel-land': (el) => {
      const k = el.dataset.k, f = el.closest('form'); if (!f) return;
      f.Tel_Land.value = k; f.querySelector('.tel-land').innerHTML = telLandKnopf(k);
      const l = LAENDER.find((x) => x[0] === k), nr = f.tel;
      nr.placeholder = l ? l[3] : '+48 123 456 789';
      if (k === 'XX') { if (nr.value && nr.value.charAt(0) !== '+') nr.value = '+' + nr.value.replace(/[^0-9]/g, ''); } else if (nr.value && nr.value.charAt(0) !== '+') nr.value = telGruppen(k, telNational(k, nr.value));
      document.getElementById('tel-liste').hidden = true; document.getElementById('tel-vorschau').textContent = telVorschau(k, nr.value); nr.focus();
    },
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
    weiter: () => {
      dokStand();
      if (!dokOk(S.flow.idx)) {
        naechstesFeld();
        hinweis('Erst alles ausfüllen' + (ED.ziel ? ' – als Nächstes: ' + ED.ziel.name : '') + '.');
        return;
      }
      go(S.flow.maxReached >= S.flow.docs.length ? S.flow.docs.length : S.flow.idx + 1);
    },
    'dok-zurueck': () => { if (S.flow.idx > 0) go(S.flow.idx - 1); },
    schritt: (el) => go(+el.dataset.i),
    springen: (el) => { const x = S.probleme[+el.dataset.k]; if (x && x.angaben) { S.modal = { typ: 'angaben' }; zeigeModal(); } else if (x) go(x.i, x.page, x.y); },
    'springen-dok': (el) => go(+el.dataset.i, +el.dataset.p, +el.dataset.y),
    senden: () => allesSenden(false),
    speichern: () => allesSenden(true),
    neubeginnen: () => frage('Neu beginnen?', 'Alles Ausgefüllte für diese Person wird verworfen.', 'Alles verwerfen', async () => {
      sichern();
      const d = entwurfDaten();
      await kvLoeschen('entwurf'); zuruecksetzen();
      toast('Erstgespräch verworfen.', { knopf: 'Rückgängig', fn: async () => { if (d) { await kvSchreiben('entwurf', d); await entwurfFortsetzen(); } } });
    }),
    fertig: () => zuruecksetzen(),
    // Fotos
    foto: (el) => kameraOeffnen(el.dataset.id, 'liste'),
    'foto-jetzt': () => { if (S.flow && S.flow.eintrag) kameraOeffnen(S.flow.eintrag, 'jetzt'); },
    'foto-spaeter': () => {
      const p = S.flow && S.flow.person, wer = p ? p.vor + ' ' + p.nach : '';
      zuruecksetzen();
      toast('Gespeichert: ' + wer + '. Das Foto später über „Fotos machen“ ergänzen.');
    },
    'ohne-foto': (el) => {
      const e = S.queue.find((x) => x.id === el.dataset.id); if (!e) return;
      const wer = e.person.vor + ' ' + e.person.nach;
      frage('Ohne Foto senden?', 'Die Unterlagen von ' + wer + ' werden ohne Foto gesendet. In der Mail steht „Foto fehlt – bitte nachreichen“.', 'Ohne Foto senden', async () => {
        e.fotoWartet = false; e.ohneFoto = true; await steckbriefAnhaengen(e); await qSpeichern(e);
        if (route() === 'fotos' && !fotoFehlt().length) history.replaceState(null, '', location.pathname + '#/start');
        render(); toast('Wird ohne Foto gesendet: ' + wer + '.');
        if (navigator.onLine) senden();
      }, false);
    },
    ausloesen: () => ausloesen(),
    'kamera-zu': () => kameraZu(),
    'kamera-neu': () => kameraStarten(),
    'kamera-wechseln': () => { if (K.ausloesend) return; K.facing = K.facing === 'user' ? 'environment' : 'user'; kameraStarten(); },
    'foto-nochmal': () => kameraStarten(),
    'foto-passt': () => fotoUebernehmen()
  };

  // Doppeltipp-Schutz: kurz nach einem Tipp, der die Ansicht wechselt, löst nichts darunter aus
  const MEHRFACH_ERLAUBT = ['pin', 'undo', 'zoom', 'stift', 'hilfe-kapitel', 'u-leeren', 'fenster-hintergrund', 'tel-land-auf', 'tel-land', 'naechstes-feld'];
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
      else if (ED.pdf) { dokumentOeffnenNurText(); await seitenZeichnen(); dokStand(); }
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
      speichere(LS.vorbelegung, { hauptdienststelle: f.hauptdienststelle.value.trim() });
      toast('Vorbelegungen gespeichert. Sie gelten ab dem nächsten Erstgespräch.'); render();
    }
  });
  function dokumentOeffnenNurText() {
    const fl = S.flow;
    document.getElementById('d-unter').textContent = 'Dokument ' + (fl.idx + 1) + ' von ' + fl.docs.length + ' · ' + fl.person.vor + ' ' + fl.person.nach;
    ED.hinweis = dokHinweis(); ED.ziel = null;
  }
  document.addEventListener('input', (e) => {
    if (e.target.id === 'tel-nr') {
      const f = e.target.form, v = document.getElementById('tel-vorschau'), k = f.Tel_Land.value, roh = e.target.value;
      if (k !== 'XX' && !/^\s*(\+|00)/.test(roh) && e.inputType !== 'deleteContentBackward') { const neu = telGruppen(k, telNational(k, roh)); if (neu !== roh) e.target.value = neu; }
      if (v) v.textContent = telVorschau(k, e.target.value);
      return;
    }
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
    if (kameraOffen()) kameraZu(); // Zurück-Taste schließt die Kamera
    if (S.flow) {
      if (S.flow.ansicht === 'fertig' || S.flow.ansicht === 'foto') { zuruecksetzen(); return; } // Foto-Schritt: Unterlagen warten schon in der Warteschlange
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
    if (versandOffen()) senden();
  });

  // ── Start ───────────────────────────────────────────────────
  async function start() {
    schriftSetzen(lade(LS.schrift, 1));
    S.auth = lade(LS.auth, null);
    S.fwko = lade(LS.fwko, null);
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
      if (versandOffen()) senden();
    }
    setInterval(() => { if (versandOffen() && !S.sendet) senden(); testband(); }, 30000);
    setInterval(() => { if (!S.flow) vorlagenAktualisieren(false); }, 30 * 60000);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  start();
})();
