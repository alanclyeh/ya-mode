# NOTICE

ya is a fork of [pstack-claude](https://github.com/michael-denyer/pstack-claude) at commit [`22b5e137`](https://github.com/michael-denyer/pstack-claude/tree/22b5e137e945cb65dd29dac5fc703c13d83a00aa) (0.9.112), Michael Denyer's Claude Code port of upstream MIT-licensed work. The port's modifications and additions are (c) 2026 Michael Denyer and are released under the [MIT license](LICENSE). ya's own changes since the fork are released under the same license. All upstream copyright notices and license terms are preserved.

The port's [NOTICE at the fork commit](https://github.com/michael-denyer/pstack-claude/blob/22b5e137e945cb65dd29dac5fc703c13d83a00aa/NOTICE.md) is the full file-by-file provenance record. Its paths are that repository's (`plugins/pstack/...`), and it lists components ya has since removed.

## Upstream sources

Paths are relative to this plugin directory. Where ya renamed a component, the upstream name follows in parentheses.

| Component | Upstream | Copyright | License | License file |
| --- | --- | --- | --- | --- |
| `skills/ya-mode/` (`poteto-mode`), `skills/ya-help/` (`poteto-help`), `skills/setup-ya/` (`setup-pstack`), `skills/architect/`, `skills/arena/`, `skills/automate-me/`, `skills/benchmark-checklist/`, `skills/blast-radius/`, `skills/bro/`, `skills/correct/`, `skills/create-formal-verification-skill/`, `skills/create-verification-skill/`, `skills/figure-it-out/`, `skills/how/`, `skills/in-your-own-words/`, `skills/interrogate/`, `skills/ketchup/`, `skills/ketchup-video/`, `skills/maintain-formal-verification-skill/`, `skills/maintain-verification-skill/`, `skills/recall/`, `skills/reflect/`, `skills/sharpen/`, `skills/show-me-your-work/`, `skills/statechart/`, `skills/swarm/`, `skills/tdd/`, `skills/teach/`, `skills/technical-writing/`, `skills/typescript-best-practices/`, `skills/unslop/`, `skills/why/`, `agents/ya-agent.md` (`poteto-agent`) | [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/e46364b8be46000b7df0f260550cd712afbb8d36/pstack), with later additions up to [e73df47](https://github.com/cursor/plugins/tree/e73df47/pstack) | (c) 2026 Lauren Tan | MIT | [LICENSE](LICENSE) |
| `skills/make-pr-easy-to-review/`, `skills/fix-ci/`, `skills/fix-merge-conflicts/`, `skills/get-pr-comments/`, `skills/what-did-i-get-done/` | [cursor/plugins/cursor-team-kit @ e46364b](https://github.com/cursor/plugins/tree/e46364b8be46000b7df0f260550cd712afbb8d36/cursor-team-kit) | (c) 2026 Cursor | MIT | [LICENSE-cursor-team-kit](LICENSE-cursor-team-kit) |
| `skills/thermos/`, `skills/thermo-nuclear-review/`, `skills/thermo-nuclear-code-quality-review/` | [cursor/plugins/thermos @ 118e73b](https://github.com/cursor/plugins/tree/118e73b0e196e4d49d5aade7ce6dd8985a621f68/thermos) | (c) 2026 Cursor | MIT | [LICENSE-thermos](LICENSE-thermos) |
| `skills/babysit/` (independently authored by the port; its workflow is informed by Cursor's public `/babysit` behavior) | [pstack-claude @ 22b5e137](https://github.com/michael-denyer/pstack-claude/tree/22b5e137e945cb65dd29dac5fc703c13d83a00aa) | (c) 2026 Michael Denyer | MIT | [LICENSE](LICENSE) |

`LICENSE-cursor-team-kit` and `LICENSE-thermos` are copied verbatim from upstream cursor-team-kit and thermos.
