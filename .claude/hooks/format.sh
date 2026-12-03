#!/usr/bin/env bash
# Formatiert eine von Claude bearbeitete Datei mit Prettier.
# Fehler werden ignoriert, damit der Hook den Arbeitsfluss nie blockiert.
set -u

file=$(jq -r '.tool_input.file_path // empty')
[ -z "$file" ] && exit 0
[ -f "$file" ] || exit 0

case "$file" in
  *.astro | *.ts | *.tsx | *.js | *.mjs | *.json | *.css | *.md | *.mdx | *.yml | *.yaml) ;;
  *) exit 0 ;;
esac

# Node ggf. über fnm bereitstellen, falls nicht im PATH.
if ! command -v node >/dev/null 2>&1 && command -v fnm >/dev/null 2>&1; then
  eval "$(fnm env)"
  fnm use --silent-if-unchanged >/dev/null 2>&1 || true
fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
[ -x node_modules/.bin/prettier ] || exit 0
node_modules/.bin/prettier --write --ignore-unknown "$file" >/dev/null 2>&1 || true
exit 0
