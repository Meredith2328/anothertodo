<p align="center"><strong>anothertodo</strong> (<code>atd</code>) is a local-first CLI todo manager with one-line fuzzy input, a terminal UI, native reminders, and Git sync.</p>

<p align="center">
  <img src=".assets/TUI.png" alt="anothertodo TUI" width="85%" />
</p>

<p align="center">
  <a href="README.md">中文</a> ·
  <a href="https://meredith2328.github.io/anothertodo/">Docs</a> ·
  <a href="apps/android/README.md">Android App</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## Quickstart

### Install

Download a standalone executable for your platform from [GitHub Releases](https://github.com/Meredith2328/anothertodo/releases) (no Node.js runtime required):

- **macOS (Apple Silicon)**: download `AnotherTodo-macos-arm64.dmg` and drag AnotherTodo to Applications.
- **Windows**: download `atd-windows.exe` and double-click to launch the TUI.
- **Linux**: download the binary, run `chmod +x`, and execute.

<details>
<summary>Install from source (Node.js 22+)</summary>

```bash
npm ci
npm run build
npm link
```

</details>

### Usage

Run `atd` to open the TUI, or manage tasks from the command line:

```bash
atd                                                     # Open the TUI (keyboard/mouse, :gtd, D graph, , settings)
atd add "tomorrow 2-3pm review meeting urgent #work"    # One-line date, priority, tags, and reminders
atd project "Read CSAPP" "Chapter 1" "Chapter 2"        # Sequential project steps
atd list                                                # Grouped agenda: overdue / today / upcoming
atd done 3fbd                                           # Complete a task by ID prefix
atd watch --install                                     # Install background reminder watcher
atd sync --setup <your-private-git-repo>                # Set up private Git sync
```

All tasks are stored as plain-text JSONL in `~/.atd/`. The code is open source; your data stays private.

## Docs

- [**Full Documentation (VitePress)**](https://meredith2328.github.io/anothertodo/)
- [**Projects, GTD & Recommendation Scripts**](./docs/projects-gtd.md)
- [**Focus Views**](./docs/focus-views.md)
- [**Input Enhancements**](./docs/input-enhancements.md)
- [**Android App & Build Guide**](./apps/android/README.md)
- [**Changelog**](./CHANGELOG.md)
