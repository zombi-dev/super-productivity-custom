<p align="center">
  <img src="docs/screens/custom/banner.webp" width="100%" alt="Super Productivity Custom">
</p>

<p align="center">
  <strong>Plan your day. Track tasks that overlap.</strong><br>
  An independent, offline-first fork of <a href="https://github.com/super-productivity/super-productivity">Super Productivity</a> with parallel timers and a built-in desktop MCP server.
</p>

<p align="center">
  <a href="https://github.com/zombi-dev/super-productivity-custom/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/zombi-dev/super-productivity-custom?label=release&amp;labelColor=11274b&amp;color=1966c9"></a>
  <a href="#desktop-mcp"><img alt="52 MCP tools" src="https://img.shields.io/badge/MCP-52_tools-08788a?labelColor=11274b"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/MIT-256b57"></a>
</p>

<p align="center">
  <a href="#download"><strong>Download</strong></a> ·
  <a href="#custom-features">Features</a> ·
  <a href="#screenshots">Gallery</a> ·
  <a href="CUSTOM.md">Guide</a>
</p>

## Take the call. Keep the render running.

The trailer has been rendering for 18 minutes when Maya calls. Hold <kbd>Ctrl</kbd> or <kbd>⌘</kbd> and click **Play** on the call. Open **+1** to pause either timer or stop both. On a phone, choose **Track alongside current task** from the second task’s menu.

<p align="center">
  <a href="docs/screens/custom/parallel-timers.webp"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/screens/custom/parallel-timers.webp">
    <img src="docs/screens/custom/parallel-timers.gif" width="100%" alt="The two running tasks are highlighted. Pausing Call Maya leaves Render the trailer running. Ctrl-clicking Play starts the call timer alongside it again.">
  </picture></a>
  <br><sub>Recorded in the app with sample tasks. <a href="docs/screens/custom/parallel-timers.webp">Still image</a> · <a href="CUSTOM.md#track-several-tasks">Timer controls</a></sub>
</p>

Each task gets the full interval. A 10-minute call during a 30-minute render adds up to **40 task minutes in 30 minutes of clock time**. Recorded time syncs with the original app. Extra running timers stay on this device until you stop them or end the session.

## Download

**20.4.0-custom.4** · [Release notes](https://github.com/zombi-dev/super-productivity-custom/releases/tag/v20.4.0-custom.4) · [All versions](https://github.com/zombi-dev/super-productivity-custom/releases)

| Download                                                                                                                                                                       | First launch                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| [**Linux x64** (TAR.GZ)](https://github.com/zombi-dev/super-productivity-custom/releases/download/v20.4.0-custom.4/Super-Productivity-Custom-20.4.0-custom.4-linux-x64.tar.gz) | Run `superproductivity` from the extracted folder.                                   |
| [**Windows x64** (ZIP)](https://github.com/zombi-dev/super-productivity-custom/releases/download/v20.4.0-custom.4/Super-Productivity-Custom-20.4.0-custom.4-windows-x64.zip)   | Extract everything and run `Super Productivity.exe`. The portable build is unsigned. |
| [**Android** (APK)](https://github.com/zombi-dev/super-productivity-custom/releases/download/v20.4.0-custom.4/Super-Productivity-Custom-20.4.0-custom.4-android.apk)           | Upgrade Custom or install alongside the original app. Each has its own storage.      |
| [**Self-hosted web** (ZIP)](https://github.com/zombi-dev/super-productivity-custom/releases/download/v20.4.0-custom.4/Super-Productivity-Custom-20.4.0-custom.4-web.zip)       | Serve the extracted files over HTTPS or on localhost.                                |

<details>
<summary><strong>Verify a download with SHA-256</strong></summary>

Save [SHA256SUMS](https://github.com/zombi-dev/super-productivity-custom/releases/download/v20.4.0-custom.4/SHA256SUMS) beside the downloaded file. In that folder, run:

```bash
sha256sum --ignore-missing -c SHA256SUMS
```

Look for `OK` beside your file. In Windows PowerShell, compare the two hashes below. Letter case can differ.

```powershell
Get-FileHash .\Super-Productivity-Custom-20.4.0-custom.4-windows-x64.zip -Algorithm SHA256 | Select-Object -ExpandProperty Hash
Select-String 'windows-x64.zip' .\SHA256SUMS
```

</details>

> [!IMPORTANT]
> **Already using Super Productivity?** [Back up your workspace](CUSTOM.md#switch-editions-and-keep-your-data) and quit the desktop app, including its tray icon. Both editions can share a profile. Run one at a time and get desktop updates from [this repository](https://github.com/zombi-dev/super-productivity-custom/releases/latest).
>
> **Before Finish Day**, sync every device. Archiving a task can discard time or notes that another device hasn’t synced yet ([upstream #12930](https://github.com/super-productivity/super-productivity/issues/12930)).

## Custom features

Custom adds [parallel timers](CUSTOM.md#track-several-tasks) and expands the [desktop MCP server](#desktop-mcp) from 9 tools to 52. You can ask an assistant to log time, update a repeat rule or check your habits.

**20.4.0-custom.4** also includes these improvements over the latest official stable release, [Super Productivity 20.4.0](https://github.com/super-productivity/super-productivity/releases/tag/v20.4.0):

- **[Find a task by ID](CUSTOM.md#organize-a-task-list).** Paste an ID from MCP or the local API into Search. To go the other way, choose **More → Copy task ID** on a task.
- **[Open a day from Month](CUSTOM.md#plan-the-week).** Tap today’s date or a future date to see the full schedule, including tasks that didn’t fit on your phone.
- **[Keep notes between checklists](CUSTOM.md#connect-other-apps).** The sync.md plugin keeps headings and paragraphs in place. You can recover tasks removed from the file in **History → Recently deleted**.
- **[Count a habit offline](CUSTOM-REFERENCE.md#habit-counts-on-two-devices).** Tap the counter once on your phone and once on your computer. With custom.3 or later on both, syncing adds two to the total.
- **[Reuse a checklist](CUSTOM.md#duplicate-a-selection).** Give a subtask its own steps. Select several tasks and press <kbd>Ctrl</kbd>+<kbd>D</kbd> to copy them beside the originals.
- **[Finish a recurring task early](CUSTOM.md#finish-a-recurring-task-early).** Mark Friday’s backup done on Thursday. Friday won’t bring a second copy.
- **[Draw a time block](CUSTOM.md#schedule-a-task-without-leaving-the-calendar).** Drag across a free hour in Schedule, then type `#` or `+` to choose a tag or project.
- **[Log work to Google Calendar](CUSTOM.md#connect-other-apps).** Opt in on desktop to add an event when you stop or switch your primary timer.

[Compare the two releases](CUSTOM-REFERENCE.md#features-since-super-productivity-2040) · [Habit sync limits](CUSTOM-REFERENCE.md#habit-counts-on-two-devices)

## Screenshots

**Plan the week on your computer, then check Today on your phone.** Click a date in Planner to jump ahead. On a phone, tap the month above the calendar. You can work offline and turn on sync when you want to use more than one device.

[![Three days of a film project in Planner beside the same Monday’s tasks in the mobile Today view, including two subtasks and a deadline](docs/screens/custom/planner-and-today.webp)](docs/screens/custom/planner-and-today.webp)

<p align="center">
  <a href="docs/screens/custom/schedule.webp"><img width="49%" src="docs/screens/custom/schedule.webp" alt="Week view with film work, trail mapping and personal time in different project colors"></a>
  <a href="docs/screens/custom/habit-history.webp"><img width="49%" src="docs/screens/custom/habit-history.webp" alt="A year of daily reading and outdoor walks in the Habits history view"></a>
</p>

- **[Schedule](CUSTOM.md#plan-the-week)** — Drag a block to another day, keep its reminder and resize it even if the task ran over.
- **[Habit history](CUSTOM.md#review-habits-and-activity)** — Pick a square to see what you recorded that day. Return to the same week when you’re done.
- **[Quick entry](CUSTOM.md#organize-a-task-list)** — Type `Call Maya 15m/15m ^d` to log a finished call. Use <kbd>Shift</kbd>+<kbd>I</kbd> to jump to the Inbox.

## Desktop MCP

The Linux and Windows apps include an optional [Model Context Protocol server](CUSTOM-REFERENCE.md#desktop-assistant-access). It’s off by default. To try it, [connect an assistant](CUSTOM.md#connect-an-assistant) with **Read tasks** as its only permission.

> Which Ridgeline tasks are still open today? Group them by tag and leave everything unchanged.

<p align="center">
  <a href="docs/screens/custom/assistant-access.webp"><img width="680" src="docs/screens/custom/assistant-access.webp" alt="Assistant access on Linux with Read tasks enabled. Notes, Inbox capture, time tracking and full workspace access are unchecked."></a>
</p>

With all permissions enabled, the server offers [52 tools](CUSTOM-REFERENCE.md#desktop-assistant-access) for tasks, timers, worklogs, projects, tags, notes, repeat rules and habits. **Full workspace access** can read notes and delete records independently of the other switches. The server listens on localhost, and your assistant may send what it reads to its model provider.

## Build and contribute

Use [Node.js 22.23.3](.nvmrc) and npm to run the web client locally:

```bash
git clone https://github.com/zombi-dev/super-productivity-custom.git
cd super-productivity-custom
npm ci
npm run startFrontend
```

For desktop, Android, production web builds and tests, see the [build instructions](CUSTOM-REFERENCE.md#build-from-source). [Report a bug](https://github.com/zombi-dev/super-productivity-custom/issues/new/choose) with the custom version, platform and steps to reproduce it using sample tasks. Keep backups, access keys and personal information out of public reports.

[Contributing](CONTRIBUTING.md) · [Security reports](SECURITY.md) · [Original app documentation](https://super-productivity.com/docs/)

## Credits

Super Productivity Custom builds on [Super Productivity](https://github.com/super-productivity/super-productivity) by Johannes Millan and its contributors. This edition includes [132 individually selected contributions](CUSTOM-REFERENCE.md#included-upstream-contributions) alongside regular [upstream reviews](CUSTOM-REFERENCE.md#upstream-commit-reviews).

[MIT license](LICENSE) · Copyright © 2018 Johannes Millan · [Support the original project](https://github.com/sponsors/johannesjo)
