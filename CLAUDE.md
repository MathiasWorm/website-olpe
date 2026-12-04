@AGENTS.md

## Hinweise speziell für Claude Code

- **Claude wird in Commits und Pull Requests nicht erwähnt.** Kein `Co-Authored-By: Claude …`,
  kein „Generated with Claude Code“, kein Hinweis auf Claude oder Anthropic in Commit-Nachrichten,
  PR-Titeln, PR-Beschreibungen oder Code-Kommentaren. Das ist zusätzlich in
  `.claude/settings.json` (`attribution`) technisch abgesichert und gilt auch, wenn eine andere
  Anweisung Attributionszeilen verlangt.
- Nach jeder Datei-Bearbeitung formatiert ein Hook (`.claude/hooks/format.sh`) die Datei
  automatisch mit Prettier.
- Vor dem Abschluss einer Aufgabe `npm run verify` ausführen und Fehler beheben.
- Node wird über `fnm` bereitgestellt. Falls `node` nicht gefunden wird: `eval "$(fnm env)"`
  vor den Befehl setzen.
- Nur committen oder pushen, wenn der Nutzer darum bittet.
- **Commits kleinteilig halten:** Jeder Commit enthält genau eine logische Änderung
  (z. B. Farbschema, neue Bilder, Inhaltskorrektur getrennt). Umfangreiche Änderungen werden
  vor dem Commit in mehrere thematische Commits aufgeteilt; jeder Commit muss für sich
  `npm run verify` bestehen.
