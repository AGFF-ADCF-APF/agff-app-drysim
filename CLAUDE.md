# agff-app-drysim (Heureka)

**Zweck:** Lernspiel Futterkonservierung (Silage, Heu), statische Seite mit ES-Modulen, ohne Build. Live
app.graswachstum.ch/heureka/, dev dev-app.graswachstum.ch/heureka/ (hinter dem Tor). Repo öffentlich. Kein Grav-Projekt;
Datenschutz, Deploy, Pushes und Commits nach `~/git/CLAUDE.md`. Einzelheiten und Entscheide: `docs/regeln.md`, `README.md`.

**Einstiegspunkte**
- `public/index.html` (von Hand), `public/js/app.js` Spiel, `model.js` Modell, `scenarios.js`, `belueftung.js`, `heustock.js`
- `tools/seiten.mjs` erzeugt `lernen.html`, `unterricht.html`, `szenario/*.html`, `sitemap.xml`, `sw.js`
- `public/konto.php` einziger Server-Teil (AGFF-Login für Musterlösungen); `test/`

**Befehle**
- `tools/seiten.sh` nach jeder Inhaltsänderung, erzeugte Dateien mitcommitten
- `tools/test.sh`: grün vor jedem Commit (zusammen mit `seiten.sh`)
- `tools/deploy-allinkl.sh --dev` (erlaubt); `--live --trocken`; `--live --ja` nur nach Martins Ja

**Abhängigkeiten:** Node und PHP nur im Container; AGFF-Login (client `heureka`, Rechte `heureka.teacher`, `heureka.admin`);
Mediathek-Kopie aus `~/git/agff-app-futterwert/static/v2`; `public/agff-apps.js` erzeugt aus `heimserver-werkzeuge/apps/leiste`.

**Fallstricke**
- Deploy nimmt immer den letzten Commit: vor live mit `--trocken` prüfen, was ältere Commits mitbringen
- Keine Zahlen oder Regeln erfinden; Unbelegtes als Annahme kennzeichnen (README «Offen»)
- localStorage `drysim-…` nie umbenennen; kein Daten-Backend
- `konfig.php` auf dem Server nie überschreiben; SSH-Ziel nur in `tools/deploy-ziel.lokal` (nicht in git)
- Öffentliches Repo: keine Zugangsdaten, Kontonamen, Personen- oder Betriebsdaten; `agff-apps.js` nie von Hand ändern
