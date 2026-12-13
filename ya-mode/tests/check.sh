#!/bin/sh
# Skill references are intact.
root=$(cd "$(dirname "$0")/.." && pwd)
fail=0
check() { if [ "$2" = ok ]; then echo "ok   $1"; else echo "FAIL $1"; fail=1; fi; }

node "$root/tools/refgraph.mjs" "$root/skills" check "$root/tools/banned.txt" >/dev/null && r=ok || r=bad
check "no banned references, no broken links" $r
! grep -rqE "codex-tools|pi-tools|copilot-tools|muse-tools|generate\.mjs|pstack-claude|principle-[a-z]|inherit-parent|ya-models\.md. line" "$root/skills" "$root/agents" --include='*.md' --exclude-dir=licenses && r=ok || r=bad
check "no runtime-map or generator references" $r

missing=$(for f in "$root"/skills/*/scripts/*.mjs "$root"/skills/*/scripts/*.sh; do
  n=$(basename "$f"); n=${n%.*}; ls "$root/tests/scripts/$n".test.* >/dev/null 2>&1 || printf '%s ' "$n"; done)
[ -z "$missing" ] && r=ok || r=bad
check "every skill script has a test in tests/scripts${missing:+ (missing: $missing)}" $r

untriggered=$(git -C "$root/.." grep -nE '(#|//|/[*]) ?(shortcut|ponytail):' | grep -vE '(shortcut|ponytail): *[^,]+, *[^ ]' | cut -d: -f1,2 | tr '\n' ' ')
[ -z "$untriggered" ] && r=ok || r=bad
check "every shortcut: marker names a ceiling and an upgrade trigger${untriggered:+ (missing: $untriggered)}" $r

v=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$root/.claude-plugin/plugin.json")
docs="$root/../docs"
[ -f "$docs/code-flow-v$v.svg" ] && [ -f "$docs/code-flow-v$v.png" ] && grep -q "^Version: $v," "$docs/code-flow.md" && r=ok || r=bad
check "docs/code-flow is drawn for plugin version $v" $r

exit $fail
