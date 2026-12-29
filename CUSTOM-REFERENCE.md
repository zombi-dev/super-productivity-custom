---
title: Super Productivity Custom technical reference
type: reference
domain: super-productivity
---

# Super Productivity Custom technical reference

For everyday use, start with the [custom user guide](CUSTOM.md).
Version `20.4.0-custom.4` includes [upstream through 73dcde78bb](https://github.com/super-productivity/super-productivity/commit/73dcde78bb0f13d40da97f98ea905deaeb4e26a1), [selected contributions](#included-upstream-contributions), parallel timing and the desktop MCP server.
[PR #32](https://github.com/zombi-dev/super-productivity-custom/pull/32) brings in 44 upstream commits since custom.3 and ten more [individual PRs](#added-in-2040-custom4). Three upstream reports led to changes in Custom: [task ID lookup](https://github.com/super-productivity/super-productivity/issues/13010), [readable drag times on small screens](https://github.com/super-productivity/super-productivity/issues/12965) and [keeping uploaded plugins when the app shuts down](https://github.com/super-productivity/super-productivity/issues/13005).
[PR #31](https://github.com/zombi-dev/super-productivity-custom/pull/31) adds [two-device habit counting](#habit-counts-on-two-devices) to the [169 upstream commits included in custom.2](https://github.com/zombi-dev/super-productivity-custom/pull/27).
The fork also includes [glob 15.0.9](https://github.com/zombi-dev/super-productivity-custom/pull/28) and [postcss-selector-parser 7.2.1](https://github.com/zombi-dev/super-productivity-custom/pull/29).

## Features since Super Productivity 20.4.0

The baseline is [Super Productivity 20.4.0](https://github.com/super-productivity/super-productivity/releases/tag/v20.4.0), the latest official release as of December 29, 2026. The features below ship in the [20.4.0-custom.4 downloads](https://github.com/zombi-dev/super-productivity-custom/releases/tag/v20.4.0-custom.4).

**Custom extensions.** [Parallel timers](CUSTOM.md#track-several-tasks) record overlapping intervals on separate tasks. The official desktop app offers [nine MCP tools](https://github.com/super-productivity/super-productivity/blob/v20.4.0/electron/mcp/mcp-tools.ts#L639-L649). Custom offers [52 with all permissions enabled](#desktop-assistant-access), including controls for individual timers, worklogs, projects, tags, notes, repeat rules and habits.

**Upstream features in the downloads.** These highlights come from [279 commits merged upstream after 20.4.0](https://github.com/super-productivity/super-productivity/compare/v20.4.0...73dcde78bb0f13d40da97f98ea905deaeb4e26a1). Some also appear in the [individual contribution credits](#included-upstream-contributions) because Custom picked them up before upstream merged them.

- **Dates and boards:** [Due dates show the year when it differs from today’s](https://github.com/super-productivity/super-productivity/pull/11242). The [Planned Date filter](https://github.com/super-productivity/super-productivity/pull/12617) can show today’s, overdue and unscheduled tasks together.
- **Integrations:** The [local REST API](https://github.com/super-productivity/super-productivity/pull/12785) can manage Today and project sections. [Plugins can read the project tree and move projects into folders](https://github.com/super-productivity/super-productivity/pull/10490).
- **Sync:** [A retried upload applies once](https://github.com/super-productivity/super-productivity/pull/12952). [Completing a task on one device survives planning it for a time on another](https://github.com/super-productivity/super-productivity/pull/13002). [Switching providers restores saved settings](https://github.com/super-productivity/super-productivity/pull/12832), and [background sync waits for the choice of data to keep](https://github.com/super-productivity/super-productivity/pull/12980).

- **Task lists:** [Three levels of tasks](https://github.com/super-productivity/super-productivity/pull/12576), [bulk duplication beside the originals](https://github.com/super-productivity/super-productivity/pull/11779) and [property choices inside the add bar](https://github.com/super-productivity/super-productivity/pull/12716).
- **Recurring tasks:** [Next dates in project and tag lists](https://github.com/super-productivity/super-productivity/pull/12883), [search between copies](https://github.com/super-productivity/super-productivity/pull/12885), [early completion](https://github.com/super-productivity/super-productivity/pull/12913) and [reusable notes that preserve edited copies](https://github.com/super-productivity/super-productivity/pull/12917).
- **Planning:** [Calendar weeks](https://github.com/super-productivity/super-productivity/pull/12501), [drag to set a new block’s length](https://github.com/super-productivity/super-productivity/pull/12427), [tag and project suggestions](https://github.com/super-productivity/super-productivity/pull/12425) and [past dates for plans and deadlines](https://github.com/super-productivity/super-productivity/pull/12799).
- **Timers and reminders:** [Tap the running task to pause on touchscreens](https://github.com/super-productivity/super-productivity/pull/12859), [Android repeat reminders without sync](https://github.com/super-productivity/super-productivity/commit/0abec0f3ca7ec8d1bf7d85c5e75c324e7cec5334), [desktop focus timers in the tray and widget](https://github.com/super-productivity/super-productivity/pull/12395) and [optional sounds for timed habits](https://github.com/super-productivity/super-productivity/pull/12507).
- **Calendars:** [Log work sessions to Google Calendar](https://github.com/super-productivity/super-productivity/pull/12781), [import nested CalDAV tasks together](https://github.com/super-productivity/super-productivity/pull/12797) and [send schedule and deadline edits back to CalDAV](https://github.com/super-productivity/super-productivity/pull/12721). Calendar writes require opt-in.
- **Imports and settings:** [Linear team, project and backlog filters](https://github.com/super-productivity/super-productivity/pull/11276), [completed Microsoft To Do tasks and dates](https://github.com/super-productivity/super-productivity/pull/12719) and [searchable setting descriptions](https://github.com/super-productivity/super-productivity/pull/12757).
- **Saved time:** [Keep tracked time alongside reminder and deadline edits](https://github.com/super-productivity/super-productivity/pull/12921) and [preserve subtask time during archive compression](https://github.com/super-productivity/super-productivity/pull/12841). [Sync every device before archiving](CUSTOM.md#continue-on-another-device).

### Habit counts on two devices

**New in 20.4.0-custom.3:** [Upstream’s habit count fix](https://github.com/super-productivity/super-productivity/pull/12927) adds counts recorded independently on two devices for the same day. In **20.4.0-custom.2**, one device could overwrite the other’s counts.

When two devices **both run the fix**, one tap on each device’s header counter adds two to the total after sync. This applies to click counters and repeated countdowns. A simple checkmark in the habit grid still toggles between zero and one. Older clients can display the merged total. If an older client also counts, the later value wins, as it does for stopwatches and manually entered totals.

Sync all devices before renaming a habit or changing its settings. With three devices, simultaneous counts and settings edits can leave different names or icons, and file-based sync can also leave different totals. A third count can still get lost if it arrives before a device uploads a merged total. See the [upstream issue](https://github.com/super-productivity/super-productivity/issues/12925) and [conflict resolution notes](docs/sync-and-op-log/protocol-change-options.md#decisions).

## Upstream commit reviews

The maintainer’s [Linux timer](tools/upstream-sync/super-productivity-upstream.timer) checks the original project’s `master` branch once a minute while the computer is awake and online. Installing Super Productivity Custom does not install this watcher.
When the commit changes, the [watcher](tools/upstream-sync/watch.sh) uses the existing GitHub CLI login to start the [sync workflow](https://github.com/zombi-dev/super-productivity-custom/actions/workflows/upstream-sync.yml).
The workflow fetches the latest commit and its history. Several commits arriving between checks go into one review together.

GitHub also checks at **23 minutes past every hour**, including when the PC is off. Scheduled jobs can run late.
**Run workflow** on the fork’s `master` branch starts an extra check.

- If the fork or the last review already contains the upstream commit, the job leaves the branch and PR alone.
- New upstream commits go to [one review PR](https://github.com/zombi-dev/super-productivity-custom/pulls?q=is%3Apr+is%3Aopen+head%3Async%2Fupstream) from `sync/upstream` to `master`.
  The job refreshes its own branch with a lease and stops before replacing unmerged manual work.
  Closing the PR dismisses that revision until upstream advances.
- A clean proposal combines both histories. If Git finds conflicts, the PR presents the upstream side for resolution against `master`.
  The proposed tree always keeps the fork’s `.github/workflows` files. Review upstream workflow changes separately.
- **Create a merge commit** preserves ancestry for the next check. Squashing or rebasing can cause earlier changes to appear again.
  Resolve conflicts on the review branch and test desktop timers, assistant permissions and two-client sync before merging.
- This job has no approval, merge, build, release or installation step. A merge changes source code only.

The [workflow](.github/workflows/upstream-sync.yml) loads the [script](.github/scripts/upstream-sync.sh) from the triggering fork commit.
It uses the run’s GitHub token with write access to contents and pull requests. The repository allows local actions only and keeps inherited workflows disabled.
The GitHub setting for creating and approving pull requests is shared. The script only creates pull requests and updates the review branch.

### Linux watcher

The [user service](tools/upstream-sync/super-productivity-upstream.service) runs a local copy of the watcher at `~/.local/libexec/super-productivity-upstream`.
It stores only the last dispatched commit ID in the user state directory. A failed dispatch retries on the next check.
The watcher needs Git and an authenticated GitHub CLI. It runs independently of the desktop app and the web client.

| Operation                                          | Command                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| Check the next run                                 | `systemctl --user status super-productivity-upstream.timer`        |
| Check recent dispatches                            | `journalctl --user -u super-productivity-upstream.service -n 30`   |
| Stop local checks and keep the hourly GitHub check | `systemctl --user disable --now super-productivity-upstream.timer` |
| Resume local checks                                | `systemctl --user enable --now super-productivity-upstream.timer`  |

## Desktop assistant access

The [connection steps and permission choices](CUSTOM.md#connect-an-assistant) are in the user guide.
The desktop endpoint is `http://127.0.0.1:3876/mcp` with bearer authentication.
The [stdio adapter](tools/mcpb/server/index.js) runs with `node tools/mcpb/server/index.js` and reads `SP_ACCESS_KEY` from the client environment.
Credentials belong in the client’s private storage. The desktop server has no tool for arbitrary routes, shell commands, plugin execution or sync credentials.

With all permission switches enabled, the server advertises 52 tools.
`tools/list` returns the schemas for the current permissions. Workspace time fields use milliseconds. Inbox capture uses `estimateMinutes` in whole minutes.
For paginated responses, follow `nextOffset` until it is null. Each edit in `bulk_update_tasks` commits separately. Check returned progress before retrying a partial update.

### Status and navigation

`get_status`, `list_tasks`, `get_task`, `get_current_task`, `list_projects`, `list_tags`, `get_workspace_status`, `get_focus`

### Tasks

`create_task`, `search_tasks`, `get_task_details`, `create_task_detailed`, `update_task`, `bulk_update_tasks`, `complete_task`, `reopen_task`, `archive_task`, `restore_task`, `delete_task`

### Timers and history

`set_current_task`, `stop_tracking`, `get_worklog`, `log_time`, `set_daily_time`, `list_running_timers`, `start_parallel_timer`, `stop_timer`

### Projects and tags

`list_project_details`, `create_project`, `update_project`, `delete_project`, `get_tag`, `create_tag`, `update_tag`, `delete_tag`

### Notes

`list_notes`, `get_note`, `create_note`, `update_note`, `delete_note`

### Recurring tasks

`list_repeat_rules`, `get_repeat_rule`, `create_repeat_rule`, `update_repeat_rule`, `delete_repeat_rule`

`update_repeat_rule` accepts `title` and `notes` for future copies. Existing tasks keep their text. An empty `notes` string clears the rule's notes. Use `get_repeat_rule` to read the notes for a single rule.

### Habits

`list_habits`, `get_habit`, `create_habit`, `update_habit`, `delete_habit`, `set_habit_value`, `increment_habit`

Use `increment_habit` to add to today’s count. Use `set_habit_value` to replace a day’s total, in milliseconds for a stopwatch. Only `increment_habit` supports [adding counts across devices](#habit-counts-on-two-devices).

## Release packages

Desktop builds skip the upstream update check and Windows installer. Get updates from the [custom releases](https://github.com/zombi-dev/super-productivity-custom/releases/latest). Each release includes `SHA256SUMS` for [verifying the four packages](README.md#download).

- **Linux x64** — Extract the archive into its own directory. Run `./superproductivity`. Keep the Wayland helper with the executable. A distribution using system Electron can also place the helper next to `app.asar`.
- **Windows x64** — Extract the full ZIP before launching `Super Productivity.exe`. This portable executable is unsigned.
- **Android** — Install the signed APK. Its application ID ends in `.custom` so it can coexist with the original. It starts with separate local storage. Use the same signing key for upgrades.
- **Web** — Extract the web ZIP and serve that directory from localhost or an HTTPS origin. Each browser origin has its own profile. Opening the HTML directly from disk will not provide a working service worker.

## Build from source

Use Node.js 22 and npm. Install dependencies with `npm ci`. A Linux desktop build also needs Rust for the Wayland helper. See [contributing](CONTRIBUTING.md) for development and testing guidance.

- Run `npm run buildFrontend:prodWeb` for the static client in `dist/browser`.
- For the APK, set up the Android SDK and JDK 21. After the web build, run `npm run sync:android`, then `cd android && ./gradlew assembleFdroidRelease`. Supply `RELEASE_KEYSTORE_PATH`, `RELEASE_KEYSTORE_ALIAS`, `RELEASE_KEYSTORE_PASSWORD` and `RELEASE_KEY_PASSWORD` from private storage.
- Run `npm run buildFrontend:prod:es6` and `npm run electron:build` for the desktop renderer and main process. Run `npx electron-builder --linux dir --win dir --x64 --publish never` for unpacked distributions. The desktop renderer has its own base URL so reloading a deep link works.
- Run `npm run quiet -- typecheck`, `npm run quiet -- test:electron` and `npm run quiet -- packages:test`. The packaged MCP test in `e2e/electron/assistant-access-smoke.cjs` requires an isolated test profile and a free loopback port 3876. The two-client sync test is in `e2e/tests/sync/supersync-parallel-timers.spec.ts` and uses a disposable SuperSync server.
- To check the timer totals on an official client, run `scripts/fetch-released-client-assets.sh .tmp/released-clients v20.4.0`. Then run `COMPAT_OLD_ASSETS=$PWD/.tmp/released-clients/v20.4.0 npm run quiet -- e2e:supersync:file e2e/tests/sync/supersync-parallel-timers.spec.ts --retries=0`. Without `COMPAT_OLD_ASSETS`, both devices use the fork.

## Included upstream contributions

These 133 entries record the source of changes selected separately from the upstream merges. Where a change later landed upstream, the fork uses the current implementation. The linked PRs retain the original discussions, commits and authorship.

### Added in 20.4.0-custom.4

- [#12956](https://github.com/super-productivity/super-productivity/pull/12956) Open a day from Month view. @GabeSilvaDev · [#12951](https://github.com/super-productivity/super-productivity/issues/12951)
- [#12958](https://github.com/super-productivity/super-productivity/pull/12958) Reject unsupported multi-letter duration units. @jashkarangiya · [#12957](https://github.com/super-productivity/super-productivity/issues/12957)
- [#12960](https://github.com/super-productivity/super-productivity/pull/12960) Preserve special characters in the AI Productivity Prompts plugin’s ChatGPT links. @pcbeingused33
- [#12961](https://github.com/super-productivity/super-productivity/pull/12961) Show drag grips in the spare margin on wide screens. @sgabenov · [#12531](https://github.com/super-productivity/super-productivity/issues/12531)
- [#12963](https://github.com/super-productivity/super-productivity/pull/12963) Report malformed backup URLs before opening the import prompt. @pcbeingused33
- [#12964](https://github.com/super-productivity/super-productivity/pull/12964) Recover from invalid local settings in quick add and native capture. @pcbeingused33
- [#12968](https://github.com/super-productivity/super-productivity/pull/12968) Keep pasted image links intact when a path contains parentheses, `#` or `?`. @pcbeingused33
- [#13004](https://github.com/super-productivity/super-productivity/pull/13004) Keep tasks removed from Markdown recoverable and protect projects when a file has no task rows. @johannesjo
- [#13017](https://github.com/super-productivity/super-productivity/pull/13017) Import the last day of a recurring all-day calendar event. @ajay1297
- [#13020](https://github.com/super-productivity/super-productivity/pull/13020) Preserve headings and text between Markdown tasks. @johannesjo

### Added in 20.4.0-custom.2

The following 54 contributions include adaptations to the current app. Issue links refer to the upstream tracker.

#### Tasks and navigation

- [#12916](https://github.com/super-productivity/super-productivity/pull/12916) Keep the caret on the same line when converting a checklist to a numbered list. @symonbaikov · [#12812](https://github.com/super-productivity/super-productivity/issues/12812)
- [#12914](https://github.com/super-productivity/super-productivity/pull/12914) Match both forms of Greek sigma in search. @symonbaikov · [#12814](https://github.com/super-productivity/super-productivity/issues/12814)
- [#12891](https://github.com/super-productivity/super-productivity/pull/12891) Optionally keep completed tasks in their list positions. @mvellazarb
- [#12880](https://github.com/super-productivity/super-productivity/pull/12880) Accept `dueDay` in task creation URLs. @thewatchacker
- [#12857](https://github.com/super-productivity/super-productivity/pull/12857) Move tasks between the backlog and the main list from the row. @Zoriot · [#7494](https://github.com/super-productivity/super-productivity/issues/7494)
- [#12848](https://github.com/super-productivity/super-productivity/pull/12848) Open the time editor from the tracking buttons. @Zoriot · [#6668](https://github.com/super-productivity/super-productivity/issues/6668)
- [#12847](https://github.com/super-productivity/super-productivity/pull/12847) Show all tags in a folder. @Zoriot · [#6868](https://github.com/super-productivity/super-productivity/issues/6868)
- [#12834](https://github.com/super-productivity/super-productivity/pull/12834) Create completed tasks with `^d`. @Zoriot · [#4477](https://github.com/super-productivity/super-productivity/issues/4477)
- [#12740](https://github.com/super-productivity/super-productivity/pull/12740) Optionally open details when clicking a title. @handy1928
- [#12340](https://github.com/super-productivity/super-productivity/pull/12340) Reuse project lookups when grouping tasks. @cocojojo5213
- [#12290](https://github.com/super-productivity/super-productivity/pull/12290) Test dragging the first subtask into a task. @yhcb21
- [#12175](https://github.com/super-productivity/super-productivity/pull/12175) Show days left in board deadline tooltips. @D0ktay
- [#12150](https://github.com/super-productivity/super-productivity/pull/12150) Include fixed shortcuts in keyboard help. @ShreyasK06 · [#10204](https://github.com/super-productivity/super-productivity/issues/10204)
- [#12013](https://github.com/super-productivity/super-productivity/pull/12013) Keep completed subtasks listed independently in Today. @Xnadir · [#12003](https://github.com/super-productivity/super-productivity/issues/12003)
- [#11918](https://github.com/super-productivity/super-productivity/pull/11918) Keep input after cancelling a new tag. @Xnadir · [#11917](https://github.com/super-productivity/super-productivity/issues/11917)
- [#11914](https://github.com/super-productivity/super-productivity/pull/11914) Add a shortcut for Inbox. @Eun0503 · [#11873](https://github.com/super-productivity/super-productivity/issues/11873)
- [#11903](https://github.com/super-productivity/super-productivity/pull/11903) Complete tasks from global search. @Zombiehamser
- [#11619](https://github.com/super-productivity/super-productivity/pull/11619) Preserve fenced code when clearing completed checklist items. @davidvornholt
- [#11214](https://github.com/super-productivity/super-productivity/pull/11214) Avoid replaying the row entrance animation when details close. @BlackCube4
- [#11123](https://github.com/super-productivity/super-productivity/pull/11123) Restore the previous title on an empty edit. @vihuynh72
- [#10581](https://github.com/super-productivity/super-productivity/pull/10581) Render Jira headings in the live editor. @H1manshu01
- [#10089](https://github.com/super-productivity/super-productivity/pull/10089) Keep existing tags when adding one through a title edit. @augustoesquivelmasciotta

#### Planning, tracking and review

- [#12892](https://github.com/super-productivity/super-productivity/pull/12892) Configure the focus preparation duration. @mrcoffeebean14 · [#6126](https://github.com/super-productivity/super-productivity/issues/6126)
- [#12871](https://github.com/super-productivity/super-productivity/pull/12871) Pin the date locale in history tests. @sanchpet · [#12869](https://github.com/super-productivity/super-productivity/issues/12869)
- [#12845](https://github.com/super-productivity/super-productivity/pull/12845) Jump to a date from planner headings. @Zoriot · [#6825](https://github.com/super-productivity/super-productivity/issues/6825)
- [#12844](https://github.com/super-productivity/super-productivity/pull/12844) Show completion in quick history. @Zoriot · [#6828](https://github.com/super-productivity/super-productivity/issues/6828)
- [#12823](https://github.com/super-productivity/super-productivity/pull/12823) Read task notes during Finish Day. @Zoriot · [#2934](https://github.com/super-productivity/super-productivity/issues/2934)
- [#12769](https://github.com/super-productivity/super-productivity/pull/12769) Clean up overdue recurring tasks across daylight saving changes. @Ali-Karaki
- [#12423](https://github.com/super-productivity/super-productivity/pull/12423) Show a schedule drag preview immediately. @davidvornholt
- [#12369](https://github.com/super-productivity/super-productivity/pull/12369) Keep reminders requiring interaction until dismissed. @cocojojo5213 · [#12008](https://github.com/super-productivity/super-productivity/issues/12008)
- [#12318](https://github.com/super-productivity/super-productivity/pull/12318) Create a scheduled task even when an existing title matches. @cocojojo5213 · [#12312](https://github.com/super-productivity/super-productivity/issues/12312)
- [#12120](https://github.com/super-productivity/super-productivity/pull/12120) Preserve the logical day when repeating a timed task across a clock change. @tiliakoos
- [#12099](https://github.com/super-productivity/super-productivity/pull/12099) Reset all checklist items in ritual notes. @Xnadir
- [#11424](https://github.com/super-productivity/super-productivity/pull/11424) Test archived project exports in every grouping mode. @scoutlanvy
- [#11355](https://github.com/super-productivity/super-productivity/pull/11355) Change titles and notes for future recurring tasks through the local API. @bworld666
- [#11199](https://github.com/super-productivity/super-productivity/pull/11199) Apply worklog export columns immediately. @davidvornholt

#### Imports and plugins

- [#12907](https://github.com/super-productivity/super-productivity/pull/12907) Set the default priority for imported tasks. @3wyj · [#12707](https://github.com/super-productivity/super-productivity/issues/12707)
- [#12866](https://github.com/super-productivity/super-productivity/pull/12866) Round AI Command estimates once before splitting hours and minutes. @SwastikTripathi
- [#12855](https://github.com/super-productivity/super-productivity/pull/12855) Configure scheduling for imported issues. @Zoriot · [#7325](https://github.com/super-productivity/super-productivity/issues/7325)
- [#12840](https://github.com/super-productivity/super-productivity/pull/12840) Optionally import GitHub sub-issues as subtasks. @Zoriot · [#6364](https://github.com/super-productivity/super-productivity/issues/6364)
- [#12399](https://github.com/super-productivity/super-productivity/pull/12399) Fix ESLint configuration in Automations and the Solid boilerplate. @tiliakoos
- [#12174](https://github.com/super-productivity/super-productivity/pull/12174) Optionally import GitLab labels as tags. @kemsar · [#5913](https://github.com/super-productivity/super-productivity/issues/5913)
- [#12085](https://github.com/super-productivity/super-productivity/pull/12085) Import tags from Microsoft To Do. @thomassth
- [#10749](https://github.com/super-productivity/super-productivity/pull/10749) Strip the virtual Today tag from plugin task writes. @andrewwbuilds · [#10737](https://github.com/super-productivity/super-productivity/issues/10737)

#### Settings, mobile and maintenance

- [#12936](https://github.com/super-productivity/super-productivity/pull/12936) Show the installed theme name in the closed selector. @popovoleksandr · [#12934](https://github.com/super-productivity/super-productivity/issues/12934)
- [#12836](https://github.com/super-productivity/super-productivity/pull/12836) Use the full settings category in the confirmation message. @Zoriot · [#5348](https://github.com/super-productivity/super-productivity/issues/5348)
- [#12833](https://github.com/super-productivity/super-productivity/pull/12833) Navigate backward through the quick tour. @Zoriot · [#4713](https://github.com/super-productivity/super-productivity/issues/4713)
- [#12763](https://github.com/super-productivity/super-productivity/pull/12763) Update Axios to 1.23.0 for the development server readiness check. @dependabot
- [#12667](https://github.com/super-productivity/super-productivity/pull/12667) Open the keyboard from Android quick add. @DanielHabenicht
- [#12643](https://github.com/super-productivity/super-productivity/pull/12643) Remove the unused year difference helper. @JxnLexn
- [#11809](https://github.com/super-productivity/super-productivity/pull/11809) Hide mobile add on views without tasks. @tiliakoos · [#8828](https://github.com/super-productivity/super-productivity/issues/8828)
- [#11219](https://github.com/super-productivity/super-productivity/pull/11219) Restore touch focus when the mobile drawer closes. @BlackCube4
- [#11194](https://github.com/super-productivity/super-productivity/pull/11194) Add a Dutch date and time format. @flying-dutch-dev
- [#11175](https://github.com/super-productivity/super-productivity/pull/11175) Keep a draggable window handle at narrow widths. @x-labb · [#9843](https://github.com/super-productivity/super-productivity/issues/9843)

### Original 69 contributions

- [#12659](https://github.com/super-productivity/super-productivity/pull/12659) feat(plugins): expose read-only menuTree in PluginAPI.getAppState()
- [#12656](https://github.com/super-productivity/super-productivity/pull/12656) feat(tasks): mark selected tasks as won't do in the bulk menu
- [#12651](https://github.com/super-productivity/super-productivity/pull/12651) fix(tasks): skip done animation delay when animations are disabled
- [#12646](https://github.com/super-productivity/super-productivity/pull/12646) feat(plugins): expose wontDoOn on the plugin Task type
- [#12632](https://github.com/super-productivity/super-productivity/pull/12632) feat(assistant-access): create subtasks with a captured task
- [#12615](https://github.com/super-productivity/super-productivity/pull/12615) fix(calendar): skip auto time blocking for tasks from any calendar provider (#12524)
- [#12614](https://github.com/super-productivity/super-productivity/pull/12614) fix(issue): explicitly set dueDay to undefined for backlog imports
- [#12605](https://github.com/super-productivity/super-productivity/pull/12605) fix(tasks): show completed checkboxes when animations are disabled
- [#12603](https://github.com/super-productivity/super-productivity/pull/12603) feat(task-repeat-cfg): allow moving a recurring task's project without a live instance (#12181)
- [#12599](https://github.com/super-productivity/super-productivity/pull/12599) fix(plugins): create brain dump tasks in the order written #12582
- [#12594](https://github.com/super-productivity/super-productivity/pull/12594) test(caldav): cover recurring VTODO exports from Thunderbird and todoman
- [#12590](https://github.com/super-productivity/super-productivity/pull/12590) feat(nav): name the sidebar rows in a tooltip while it is collapsed
- [#12584](https://github.com/super-productivity/super-productivity/pull/12584) feat(habits): add read-only habit history heatmap
- [#12579](https://github.com/super-productivity/super-productivity/pull/12579) feat(local-rest-api): get a tag by id and set its color
- [#12575](https://github.com/super-productivity/super-productivity/pull/12575) fix(a11y): label icon-only buttons in issue panel and notes
- [#12574](https://github.com/super-productivity/super-productivity/pull/12574) feat(android): offer snooze presets from reminder notifications
- [#12565](https://github.com/super-productivity/super-productivity/pull/12565) fix(schedule): snap touch taps to the same quarter hours in every day column
- [#12564](https://github.com/super-productivity/super-productivity/pull/12564) fix(schedule): let clicks in the work-start and work-end rows reach the day column
- [#12563](https://github.com/super-productivity/super-productivity/pull/12563) fix(icon-input): open suggestions on click or typing
- [#12562](https://github.com/super-productivity/super-productivity/pull/12562) fix(focus-mode): prevent task tracking resume after Flowtime break skip
- [#12561](https://github.com/super-productivity/super-productivity/pull/12561) fix(ms-todo-import): read lists from the delta round so none are missed
- [#12556](https://github.com/super-productivity/super-productivity/pull/12556) fix(schedule): make the 23:55 slot clickable
- [#12553](https://github.com/super-productivity/super-productivity/pull/12553) fix(schedule): keep the dropped length when resizing an overrun task
- [#12552](https://github.com/super-productivity/super-productivity/pull/12552) fix(mentions): insert the highlighted suggestion after the search narrows
- [#12551](https://github.com/super-productivity/super-productivity/pull/12551) fix(schedule): keep a Shift-dropped block's day when released on a timed block
- [#12541](https://github.com/super-productivity/super-productivity/pull/12541) fix(mcp): accept legacy requests carrying Mcp-Method header
- [#12538](https://github.com/super-productivity/super-productivity/pull/12538) feat(plugin): add estimate support for gitlab
- [#12535](https://github.com/super-productivity/super-productivity/pull/12535) feat(schedule): support dragging tasks between month days #5926
- [#12534](https://github.com/super-productivity/super-productivity/pull/12534) feat(tasks): add won't-do shortcut
- [#12527](https://github.com/super-productivity/super-productivity/pull/12527) fix(planner): restore focus to planner-task card when closing details panel
- [#12522](https://github.com/super-productivity/super-productivity/pull/12522) feat(tracking-presence): add Continue here to the remote tracking pill
- [#12521](https://github.com/super-productivity/super-productivity/pull/12521) feat(planner): add context menu to deadline cards
- [#12518](https://github.com/super-productivity/super-productivity/pull/12518) fix(calendar): sync time blocks for tasks created with times
- [#12516](https://github.com/super-productivity/super-productivity/pull/12516) feat(task-view-customizer): filter tasks by project folder
- [#12508](https://github.com/super-productivity/super-productivity/pull/12508) fix(github): import up to 1,000 issues instead of the first 50
- [#12507](https://github.com/super-productivity/super-productivity/pull/12507) feat(simple-counter): add completion sound and notifications for timed habits
- [#12504](https://github.com/super-productivity/super-productivity/pull/12504) feat(plugins): make plugin management page searchable
- [#12497](https://github.com/super-productivity/super-productivity/pull/12497) feat(plugins): install several plugin ZIP files at once
- [#12493](https://github.com/super-productivity/super-productivity/pull/12493) fix(ui): make success snacks follow the theme success color #8684
- [#12479](https://github.com/super-productivity/super-productivity/pull/12479) feat(tasks): allow dragging a task to add the first subtask (Fixes #8442)
- [#12477](https://github.com/super-productivity/super-productivity/pull/12477) feat(planner): edit a focused card title with the Edit title shortcut
- [#12469](https://github.com/super-productivity/super-productivity/pull/12469) fix(search): keep marks that belong to the letter when matching
- [#12461](https://github.com/super-productivity/super-productivity/pull/12461) fix(shortcuts): keep W on a view and focus its first task
- [#12454](https://github.com/super-productivity/super-productivity/pull/12454) fix(tasks): make the hidden done subtasks placeholder one line tall
- [#12435](https://github.com/super-productivity/super-productivity/pull/12435) fix(tasks): keep the time readout visible while hovering a row
- [#12425](https://github.com/super-productivity/super-productivity/pull/12425) feat(schedule): suggest tags and projects when naming a task on the schedule
- [#12424](https://github.com/super-productivity/super-productivity/pull/12424) fix(schedule): keep a dragged block where it was grabbed
- [#12418](https://github.com/super-productivity/super-productivity/pull/12418) feat(focus-mode): open overlay when session starts
- [#12414](https://github.com/super-productivity/super-productivity/pull/12414) fix(metric): exclude uncompleted zero-time tasks from activity heatmap
- [#12406](https://github.com/super-productivity/super-productivity/pull/12406) fix(caldav): add the trailing slash to the server URL
- [#12402](https://github.com/super-productivity/super-productivity/pull/12402) fix(ical): keep one task when one occurrence of a recurring event is edited #12384
- [#12401](https://github.com/super-productivity/super-productivity/pull/12401) fix(tasks): use the logical day for the approaching-deadline badge
- [#12400](https://github.com/super-productivity/super-productivity/pull/12400) fix(reminders): keep the group buttons after handling one early reminder
- [#12396](https://github.com/super-productivity/super-productivity/pull/12396) feat(notes): add tooltip for opening links while editing
- [#12391](https://github.com/super-productivity/super-productivity/pull/12391) fix(android): keep Pomodoro overtime when the native countdown ends
- [#12370](https://github.com/super-productivity/super-productivity/pull/12370) fix(tasks): focus confirmation when creating short-syntax tags
- [#12364](https://github.com/super-productivity/super-productivity/pull/12364) perf(tasks): precompute date sort keys once per pass
- [#12360](https://github.com/super-productivity/super-productivity/pull/12360) fix(tasks): align icons in subtask time totals
- [#12358](https://github.com/super-productivity/super-productivity/pull/12358) fix(planner): keep completed cards readable
- [#12356](https://github.com/super-productivity/super-productivity/pull/12356) fix(electron): preserve a resized window when activating the app
- [#12341](https://github.com/super-productivity/super-productivity/pull/12341) feat(shortcuts): add an optional shortcut for the schedule panel
- [#12321](https://github.com/super-productivity/super-productivity/pull/12321) fix(tasks): keep schedule dates clear of their icons
- [#12311](https://github.com/super-productivity/super-productivity/pull/12311) fix(tasks): set the priority of a task dropped into a priority group
- [#12304](https://github.com/super-productivity/super-productivity/pull/12304) fix(boards): preserve add-bar priority in priority views
- [#12261](https://github.com/super-productivity/super-productivity/pull/12261) fix(markdown): keep =WxH sizing on the image's own line
- [#12258](https://github.com/super-productivity/super-productivity/pull/12258) fix(short-syntax): keep relative dates in local time across DST
- [#12253](https://github.com/super-productivity/super-productivity/pull/12253) fix(tasks): keep the timer running when done tasks are archived
- [#12213](https://github.com/super-productivity/super-productivity/pull/12213) feat(tasks): attach the dropped .eml file to the created task
- [#12197](https://github.com/super-productivity/super-productivity/pull/12197) feat(attachments): add file picker for local file attachments

## Related

- [Custom user guide](CUSTOM.md)
- [Downloads and checksums](https://github.com/zombi-dev/super-productivity-custom/releases/latest)
- [Native tool permissions](electron/mcp/mcp-tools.ts) and [workspace operations](electron/mcp/workspace-tools.ts)
- [Parallel timer behavior](src/app/features/tasks/parallel-timers.ts) and [two-client sync test](e2e/tests/sync/supersync-parallel-timers.spec.ts)
