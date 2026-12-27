# Contributing to Drape Switcher

How to build the project is in the [README](README.md#build-locally).

## Commit messages

Commits and pull request titles have one form, the same in every Drape repository: `emoji type(scope): what changed`.

```
✨ feat(provider): add a high contrast theme
🐛 fix(provider): follow the system setting after a reload
📝 docs: explain how to store the choice
🔖 chore(release): 1.0.4
```

| Emoji | Type       | For                                      |
| ----- | ---------- | ---------------------------------------- |
| ✨    | `feat`     | Something new people can use             |
| 🐛    | `fix`      | Something that was broken and works now  |
| 📝    | `docs`     | README, guides, comments                 |
| 💄    | `style`    | The look, without new parts              |
| ⚡️    | `perf`     | The same result, faster or smaller       |
| ♻️    | `refactor` | Tidier code that does the same           |
| ✅    | `test`     | Tests only                               |
| 👷    | `ci`       | GitHub Actions and other automation      |
| 🔨    | `chore`    | The rest of the housekeeping             |

Two scopes have an emoji of their own: 🔖 `chore(release)` and ⬆️ `chore(deps)`.

- **The scope is optional.** It names the part you touched, in lower case: `provider`, `toggle`, `themes`, `site`, `npm`.
- **Say what changes for people**, starting with a verb: "add", "keep", "remove". No full stop at the end.
- **A breaking change** gets a `!` before the colon: `feat(npm)!: drop the old import path`.
- **Squash pull requests** and use the title as the message. That keeps the history to one line per change, without merge commits.
