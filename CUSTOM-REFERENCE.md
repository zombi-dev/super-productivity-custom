---
title: Super Productivity Custom technical reference
type: reference
domain: super-productivity
---

# Super Productivity Custom technical reference

For everyday use, start with the [custom user guide](CUSTOM.md).
The initial private build combines [upstream d91d0882a8](https://github.com/super-productivity/super-productivity/commit/d91d0882a830496ae96c30cb91f41770510e3eea), the [69 contributions](#included-upstream-contributions), parallel timing and the desktop MCP server.

## Upstream commit reviews

The [Linux timer](tools/upstream-sync/super-productivity-upstream.timer) checks the public repository’s `master` branch once a minute while the computer is awake and online.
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

### Habits

`list_habits`, `get_habit`, `create_habit`, `update_habit`, `delete_habit`, `set_habit_value`, `increment_habit`

## Release packages

- **Linux x64** — Extract the archive into its own directory. Run `./superproductivity`. Keep the Wayland helper with the executable. A distribution using system Electron can also place the helper next to `app.asar`.
- **Windows x64** — Extract the full ZIP before launching `Super Productivity.exe`. This portable executable is unsigned. Check the SHA-256 digest against the private release.
- **Android** — Install the signed APK. Its application ID ends in `.custom` so it can coexist with the original. It starts with separate local storage. Use the same signing key for upgrades.
- **Web** — Extract the web ZIP and serve that directory from localhost or an HTTPS origin. Each browser origin has its own profile. Opening the HTML directly from disk will not provide a working service worker.

## Build from source

Use Node 22, npm and the prerequisites in [the upstream contributor guide](CONTRIBUTING.md). Install dependencies with `npm ci`. A Linux desktop build also needs Rust for the Wayland helper.

- Run `npm run buildFrontend:prodWeb` for the static client in `dist/browser`.
- For the APK, set up the Android SDK and JDK 21. After the web build, run `npm run sync:android`, then `cd android && ./gradlew assembleFdroidRelease`. Supply `RELEASE_KEYSTORE_PATH`, `RELEASE_KEYSTORE_ALIAS`, `RELEASE_KEYSTORE_PASSWORD` and `RELEASE_KEY_PASSWORD` from private storage.
- Run `npm run buildFrontend:prod:es6` and `npm run electron:build` for the desktop renderer and main process. Run `npx electron-builder --linux dir --win dir --x64 --publish never` for unpacked distributions. The desktop renderer has its own base URL so reloading a deep link works.
- Run `npm run quiet -- typecheck`, `npm run quiet -- test:electron` and `npm run quiet -- packages:test`. The packaged MCP test in `e2e/electron/assistant-access-smoke.cjs` requires an isolated test profile and a free loopback port 3876. The two-client sync test is in `e2e/tests/sync/supersync-parallel-timers.spec.ts` and uses a disposable SuperSync server.

## Included upstream contributions

The 69 links below point to the original contributions. Each has an attributed commit in this repository. Some needed adjustments to work together. Inclusion here does not imply acceptance by the upstream project.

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
- [Private builds and checksums](https://github.com/zombi-dev/super-productivity-custom/releases/latest)
- [Native tool permissions](electron/mcp/mcp-tools.ts) and [workspace operations](electron/mcp/workspace-tools.ts)
- [Parallel timer behavior](src/app/features/tasks/parallel-timers.ts) and [two-client sync test](e2e/tests/sync/supersync-parallel-timers.spec.ts)
