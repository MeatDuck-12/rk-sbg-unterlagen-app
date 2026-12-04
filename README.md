# Unterlagen-App RK Seiersberg

Neue Freiwillige füllen beim Erstgespräch vier PDFs am Tablet mit Stift aus; die App schickt sie gesammelt per Mail.
Aufbau und Gestaltung wie die Volo-App, installierbar und offline nutzbar.

- **Hier auf GitHub:** nur die App (Code, Design, Symbol). Keine PDFs, keine Personendaten.
- **Im Tablet-Google-Konto:** PDFs und Logo im Drive-Ordner, Versand über Apps Script (`Code.gs`).

## Umstieg von Version 1.11 auf 2.x (einmalig, ca. 20 Minuten)

### 1. Apps Script im Tablet-Konto
1. Das bestehende Apps-Script-Projekt öffnen und den Inhalt von `Code.gs` durch die neue Fassung ersetzen.
2. Oben `TO` und `FOLDER_ID` wie bisher eintragen, bei `ADMIN_CODE` einen eigenen Code (mindestens 8 Zeichen, nicht die PIN) festlegen und speichern. Die Datei `index` im Projekt wird nicht mehr gebraucht (kann bleiben).
3. **Bereitstellen → Neue Bereitstellung** → Typ **Web-App** → Ausführen als **Ich**, Zugriff **Jeder** → Bereitstellen.
   Die Web-App-URL (endet auf `/exec`) kopieren.
   *„Jeder“ ist nötig, weil die App jetzt von GitHub aus zugreift. Geschützt ist sie durch den Geräteschlüssel: Ohne Einrichtungslink bekommt niemand Dokumente und kann nichts senden.*
   Die alte Bereitstellung läuft unverändert weiter, bis alles umgestellt ist.

### 2. GitHub
4. In `config.js` die kopierte URL bei `apiUrl` einfügen.
5. Im Repository `rk-sbg-unterlagen-app`: **Add file → Upload files** → alle Dateien und die Ordner `icons` und `lib` hineinziehen → **Commit changes**.
6. Nach 1–2 Minuten zeigt https://meatduck-12.github.io/rk-sbg-unterlagen-app/ „Dieses Tablet ist noch nicht eingerichtet“.

### 3. Tablet einrichten
7. In Apps Script oben die Funktion **`neuerEinrichtungslink`** auswählen → **Ausführen** (beim ersten Mal Berechtigungen bestätigen).
   Im Ausführungsprotokoll steht der Link (48 Stunden gültig, nur einmal verwendbar).
8. Link am Tablet in Chrome öffnen (z. B. per Mail an das Tablet-Konto schicken) → Betreuer-PIN zweimal eingeben → die Dokumente werden geladen.
9. Chrome-Menü ⋮ → **App installieren**. Die alte Verknüpfung am Startbildschirm löschen.

### 4. Testen und scharf schalten
10. In der App: **Einstellungen → Versand und Testmodus → Testmodus einschalten** → Admin-Code eingeben, Dauer wählen.
11. Einen Durchgang mit Testdaten machen, auch einmal mit ausgeschaltetem WLAN. Die Mail kommt an die Betreuer-Adresse.
12. **Testmodus jetzt ausschalten** (oder abwarten – er schaltet sich nach der gewählten Zeit selbst aus). Der gelbe Hinweis auf der Startseite verschwindet.
13. Die alte Bereitstellung (Version 1.11) unter **Bereitstellungen verwalten** archivieren.

## Pflege

| Was | Wo |
| --- | --- |
| PDF austauschen | Drive-Ordner, gleicher Name. Die App lädt neue Fassungen automatisch. |
| Logo austauschen | Drive-Ordner, Datei beginnt mit `RK_LV-Stmk_Logo` |
| Zieladresse, Betreuer-Adresse, Admin-Code | `Code.gs` oben, danach **Neue Version** |
| Testmodus | in der App: Einstellungen → Versand und Testmodus (nur mit Admin-Code, max. 4 Stunden). Notfall: Funktion `testmodusAus` im Editor ausführen |
| Texte, Vorbelegungen, Schriftgröße, PIN | in der App: Einstellungen (Betreuer-PIN) |
| Ort bei „Ort, Datum“, Feldpositionen | `formulare.js` (nur bei geändertem PDF-Layout) |
| App-Update | Dateien auf GitHub ersetzen; das Tablet holt sie beim nächsten Öffnen mit Internet |

**Statistik und Versandprotokoll** (Einstellungen in der App) speichert die Schnittstelle ohne Namen: Erstgespräche je Monat und Sendungen der letzten 30 Tage. Sendungen im Testmodus erscheinen im Protokoll mit „Test“, zählen aber nicht zur Statistik.

**Prüfnummern:** In jeder Mail steht zu jedem PDF eine Prüfnummer (SHA-256), unten auf jeder Seite die Vorgangsnummer. Zum Nachprüfen am PC (Windows): `certutil -hashfile "DS-E1_Muster-Max.pdf" SHA256` – stimmt das Ergebnis mit der Nummer in der Mail überein, ist das PDF unverändert.

**Sicherheit Testmodus:** Der Admin-Code liegt nur in `Code.gs`, nie am Tablet. Nach 5 falschen Versuchen ist das Einschalten 15 Minuten gesperrt. Bei jedem Einschalten kommt eine Mail an die Betreuer-Adresse – kommt sie unerwartet, `testmodusAus` ausführen und den Code ändern.

**Weitere Funktionen in Apps Script:** `geraeteAnzeigen` (eingerichtete Tablets), `alleGeraeteAbmelden` (z. B. wenn ein Tablet verloren ging).

## Datenschutz
- Ausgefüllte Unterlagen bleiben bis zum Senden nur am Tablet (Browser-Speicher) und werden danach dort gelöscht.
- Ein unterbrochenes Erstgespräch wird am Tablet zwischengespeichert und nach 24 Stunden automatisch gelöscht.
- Fehler-Mails enthalten keine Personendaten.
- Gesendete Mails liegen im Gesendet-Ordner des Tablet-Kontos und im Zielpostfach – dort regelmäßig in die offizielle Ablage übernehmen und löschen.

## Bibliotheken
`lib/pdf.min.mjs`, `lib/pdf.worker.min.mjs` (pdf.js, Apache 2.0) und `lib/pdf-lib.min.js` (pdf-lib, MIT) – Lizenzen im Ordner `lib`.
