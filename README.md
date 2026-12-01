[README.md](https://github.com/user-attachments/files/35682683/README.md)
# archive_47151120 – Anleitung

## Ordner

```
index.html    die Seite (musst du nicht anfassen)
content.js    ALLE Inhalte + Typo/Layout  ← hier arbeitest du
media/        Bilder und Videos, ein Unterordner pro Projekt (p01, p02 …)
README.md     diese Anleitung
```

## Lokal ansehen

`index.html` doppelklicken. Läuft ohne Server direkt im Browser.

## Neues Projekt / neues Material

1. Dateien in `media/<projekt>/` legen, z. B. `media/p06/01.jpg`
2. In `content.js` einen Projektblock `{ slug: … }` kopieren und anpassen:
   `slug` (Adresse, z. B. …/#bruder-klaus), `title`, `meta` (Zeile unter dem Titel im Register),
   `info` (Zeilen über dem Video), `media`, `text`, `facts`
3. Speichern, Browser neu laden

- Ein Projekt ohne Video: Das erste Bild wird groß gezeigt.
- Ein Eintrag ohne `media` (About, Contact): Der Text steht in der mittleren Spalte.
- Textauszeichnung: Leerzeile = neuer Absatz, `*kursiv*`, `**fett**`, `[Link](https://…)`

## Typo und Layout einstellen

1. **Aa** unten rechts öffnet das Panel
2. Schriftgrößen, Schnitte, Einzug links, Video- und Fotogröße usw. einstellen
3. **Copy settings** drücken und in `content.js` den Block `style: { … },` damit ersetzen
4. **Reset** drücken: Der Browser merkt sich die Panel-Werte, Reset lädt wieder die aus `content.js`

Für die Live-Seite in `content.js` `panel: false` setzen.
Mit `?panel` hinter der Adresse (`deinedomain.at/?panel`) öffnest du es trotzdem.

Helvetica Neue ist auf Mac und iPhone installiert. Auf Windows und Android erscheint stattdessen Arial.
Die Schnitte Thin, Light, Regular, Medium (≈ Semibold) und Bold gibt es nur auf Apple-Geräten.

## Dateien vorbereiten

**Bilder:** JPG, 2000 px lange Seite, Qualität ca. 80 (Lightroom- oder Photoshop-Export).

**Videos:** Beim Upload über GitHub im Browser sind maximal 25 MB pro Datei möglich.

```
ffmpeg -i input.mov -vf "scale=1920:-2" -c:v libx264 -preset veryfast -crf 26 -an -movflags +faststart output.mp4
```

`-an` entfernt den Ton. Lass es weg, wenn der Ton bleiben soll; die Seite hat dann einen „sound“-Schalter.
Ist die Datei zu groß, setze `-crf` auf 28–30 oder `scale=1280:-2`.

**Standbild (Poster) aus dem Video:**

```
ffmpeg -ss 1 -i output.mp4 -frames:v 1 -q:v 3 output.jpg
```

## Online stellen mit GitHub Pages (kostenlos)

1. Auf github.com ein Konto anlegen, dann **New repository** wählen. Name z. B. `archive`, auf **Public** stellen und **Create** drücken.
2. Auf „uploading an existing file“ klicken, `index.html`, `content.js` und den Ordner `media` hineinziehen, dann **Commit changes** drücken.
   Danach **Add file → Create new file** wählen, als Namen `.nojekyll` eintragen, den Inhalt leer lassen und **Commit changes** drücken.
   Ohne diese Datei veröffentlicht GitHub Pages keine Dateien, deren Name mit `_` beginnt, z. B. `_DSC1513.jpg`.
3. Unter **Settings → Pages → Build and deployment** bei Source „Deploy from a branch“ wählen, Branch `main` und Ordner `/ (root)` einstellen, **Save** drücken.
   Nach etwa 1 Minute ist die Seite online unter `https://<username>.github.io/archive/`.
4. **Eigene Domain:** Unter **Settings → Pages → Custom domain** `deinedomain.at` eintragen und **Save** drücken.
   Beim Domain-Anbieter in den DNS-Einstellungen eintragen:

```
A      @     185.199.108.153
A      @     185.199.109.153
A      @     185.199.110.153
A      @     185.199.111.153
CNAME  www   <username>.github.io
```

   Sobald es angeboten wird, unter Pages **Enforce HTTPS** aktivieren.

## Später Material hochladen (nur du)

Nur wer Schreibrechte am Repository hat, also nur du, kann etwas ändern.

1. Im Repository den Ordner `media/<projekt>` öffnen, **Add file → Upload files** wählen, Dateien hineinziehen und **Commit changes** drücken.
2. `content.js` öffnen, auf das **Stift-Symbol** klicken, die neuen Einträge ergänzen und **Commit changes** drücken.
3. Nach etwa 1 Minute ist die Seite aktualisiert.

Grenzen: 25 MB pro Datei im Browser, bis zu 100 Dateien pro Upload, die ganze Seite höchstens 1 GB.
