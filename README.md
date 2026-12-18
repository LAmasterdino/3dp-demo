# FlowPrint – 3D-Druck-Plattform-Demo

Statische, mobilfreundliche Web-App für **GitHub Pages**. Die Gestaltung orientiert sich an den beiden bereitgestellten Screenshots.

## Lokal starten

Die Dateien können direkt auf GitHub Pages veröffentlicht werden. Zum lokalen Testen empfiehlt sich ein kleiner Webserver, z. B.:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## URL-Aufbau

- `/?` oder `/index.html` – Entdecken-Startseite
- `/?site=1` bis `/?site=20` – jeweilige Modell-Detailseite
- `/?tab=work` – Arbeitsbereich-Platzhalter
- `/?tab=store` – Store-Platzhalter
- `/?tab=community` – Community-Platzhalter
- `/?tab=account` – Konto-Platzhalter
- `/?demo=1&action=slice&site=1` – Demo-Hinweis für Slicen
- `/?demo=1&action=download&site=1` – Demo-Hinweis für Drucken/Download

## Modelle und Bilder konfigurieren

Alle Modelldaten befinden sich in **`config.js`** in `window.FLOWPRINT_CONFIG.models`.

Jeder Eintrag enthält u. a.:

- `id` – URL-Parameter der Detailseite (`?site=<id>`)
- `title`, `creator`, `category`, `description` – angezeigter Text
- `coverImage` – Bild in der Startseiten-Kachel
- `detailImages` – Bildpfade für die Detailseite (erstes Bild wird aktuell verwendet)

Standard-Bildordner ist `assets/models/model-XX/`. Pro Modell sind `cover.svg` und `detail.svg` enthalten. Du kannst diese SVGs durch eigene JPG-, PNG- oder WebP-Dateien ersetzen und die Pfade in `config.js` anpassen. Beispiel:

```js
coverImage: "assets/models/model-01/cover.webp",
detailImages: ["assets/models/model-01/gallery-01.webp"]
```

Die Reihenfolge der Startseiten-Kacheln wird durch `homeColumns` in `config.js` gesteuert. Die beiden Arrays enthalten Modell-IDs für die linke und rechte Spalte.

## GitHub Pages veröffentlichen

1. ZIP entpacken und alle enthaltenen Dateien in das Stammverzeichnis eines GitHub-Repositories legen.
2. In GitHub unter **Settings → Pages** als Quelle den gewünschten Branch und `/ (root)` auswählen.
3. Nach dem Veröffentlichen die Seiten-URL aufrufen. Die Query-URLs (`?site=1` usw.) funktionieren ohne separate HTML-Dateien.

## Verhalten

Die meisten sichtbaren Bedienelemente sind bewusst nur optische Demo-Elemente. Die Modellkacheln öffnen ihre Detailseite. Unten wechseln die fünf Navigationselemente zwischen der Entdecken-Seite und einfachen Platzhalterseiten. **Slicen** und **Drucken** öffnen eine Demo-Hinweisseite; es findet kein Download und kein echter Druck-/Slicer-Vorgang statt.

Die App blendet keine Android-Statusleiste, Uhrzeit oder Android-Home-Navigationsleiste ein. Diese Elemente gehören zum Betriebssystem bzw. Browser und werden von der Webseite nicht dupliziert.
