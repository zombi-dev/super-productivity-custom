---
title: Use Super Productivity Custom
type: how-to
domain: super-productivity
---

# Use Super Productivity Custom

Keep using **Today**, your projects and the usual Play button. When two tasks overlap, you can now time both. You can also connect a desktop assistant, drag tasks between days and see a year of habit history.

[Download the custom edition](https://github.com/zombi-dev/super-productivity-custom/releases/latest) for Linux, Windows, Android or the web. If you already use Super Productivity, [back up your data before switching](#switch-editions-and-keep-your-data).

Coming from **Super Productivity 20.4.0**? [See which later upstream features ship in Custom](CUSTOM-REFERENCE.md#features-since-super-productivity-2040). “Not released yet” in the upstream guides refers to the original app.

| I want to…                                                | Start here                                                                |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| Time a call while a build runs                            | [Track several tasks](#track-several-tasks)                               |
| Ask an assistant to organize tasks or log time            | [Connect an assistant](#connect-an-assistant)                             |
| Turn a task into a subtask or clear several tasks at once | [Organize a task list](#organize-a-task-list)                             |
| Finish Friday’s recurring task on Thursday                | [Finish a recurring task early](#finish-a-recurring-task-early)           |
| Move a block or edit a deadline                           | [Plan the week](#plan-the-week)                                           |
| Use the keyboard, focus timer or phone reminders          | [Set shortcuts and reminders](#set-shortcuts-and-reminders)               |
| See which days I met a goal                               | [Review habits and activity](#review-habits-and-activity)                 |
| Attach an email or open a link inside a note              | [Keep files and links with a task](#keep-files-and-links-with-a-task)     |
| Find a plugin or bring in issues and events               | [Connect other apps](#connect-other-apps)                                 |
| Continue on another device                                | [Switch editions and keep your data](#switch-editions-and-keep-your-data) |

If a section is missing, open **Settings → General → App Features**. You can turn on **Time tracking**, **Schedule**, **Focus mode** and **Habits** individually.

You can also search Settings by description. Try `kanban` to find **Views**.

## Track several tasks

Suppose you start a build, then take a call while it runs. You want the build timer to keep going during the call.

1. Click **Play** on _Run build_. The button says **Start tracking time** when you hover over it. This is your primary task.
2. Hold **Ctrl** (or **⌘**) and click **Play** on _Take call_. On a touchscreen, open the second task’s menu and choose **Track alongside current task**.
3. Look for **+1** in the header. It counts the extra timers. Open **+1** (**Manage running timers**) to see both tasks.
4. When the call ends, pause _Take call_ on its row or select its name in the timer menu. _Run build_ keeps running.

**Each timer gets the whole interval.** If the build takes 30 minutes and the call overlaps the last 10, the app records 30 minutes for the build and 10 for the call. The total is 40 task minutes over 30 minutes of clock time. Check for overlap before using that sum for billing.

| To do this                      | Use this control                                                                                                                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Switch your primary task        | Click **Play** normally on another task. Hold **Ctrl** or **⌘** to keep the first task running too.                                                                                                    |
| Pause just the primary task     | Pause its **row** or pick its name in the **+** menu. The first remaining timer takes its place.                                                                                                       |
| Stop the group                  | Open the **+** menu and choose **Pause all timers**, or use the global pause control.                                                                                                                  |
| Track work inside a parent task | Start an open subtask. You can time a [nested group](#nest-a-step-under-a-subtask) and its steps separately. The main task, completed tasks and tasks marked **Won't do** cannot join the timer group. |

Focus sessions, the desktop tray and the task shown to other devices follow the primary task. After an idle pause, check the list and restart the extra timers you still need. Idle detection can deduct only the overlapping time from each extra timer.

**What survives a restart?** The time already recorded on each task syncs like ordinary tracked time. The group of running timers belongs to this session on this device. Recreate it after restarting or switching devices.

To correct a time entry, right-click **Play** or **Pause** on the task. If the task has subtasks, edit the time on the individual steps.

On a phone, tap the triangle on a running task to pause it. The task stays open. Tapping the circle on an idle task completes it.

## Connect an assistant

The Linux and Windows apps include a local server that speaks the Model Context Protocol (MCP). It lets a compatible assistant use Super Productivity while the desktop app is running. You can use all the other features without connecting one.

1. Open **Settings → General → Misc Settings** on the computer running the assistant.
2. Turn on **Enable assistant access (MCP, desktop only)**. Look for **Running at** followed by the local address.
3. Under **Permissions**, select only **Read tasks** for a read-only connection. Leave **Full workspace access** off.
4. Choose **Generate access key**. Save the key privately while it is visible. The app shows it once.
5. Under **Connect an assistant**, use the generated command for Claude Code or copy the HTTP configuration into your client’s MCP settings. Treat any setup text containing the key like a password.
6. Ask _“Which open tasks are in Today? List their titles without changing anything.”_ Compare the reply with **Today** in the app.

### Choose what the assistant can do

| Permission                                                   | A request to try                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **Read tasks**                                               | “List my open tasks in the Website project and group them by tag.”                                |
| **Also read task notes** with **Read tasks**                 | “Summarize the notes on Prepare demo.”                                                            |
| **Add new tasks to the Inbox**                               | “Add Prepare demo with two subtasks, Check the slides and Test the microphone.”                   |
| **Start, switch and stop time tracking** with **Read tasks** | “Start tracking Test the microphone. Tell me which task is running.”                              |
| **Full workspace access**                                    | “Show my running timers. Start Run build alongside my call, then stop only Run build when I ask.” |

Inbox capture accepts dates, deadlines, estimates and up to 20 direct subtasks. Choose either a repeat schedule or subtasks when capturing a new task. You can’t combine both in a single request. Ask explicitly for a date or tag. Typing short syntax into a captured title leaves it as text.

### Use full access deliberately

**Full workspace access works independently of the narrower switches.** It can read private notes and delete records even when the separate read switches are off. Changes can sync to other devices. A local connection still lets the assistant send what it reads to its model provider.

Once you trust the client, try a request with a clear limit.

- **Tasks and archives** — “Find archived demo tasks. Show me which ones you would restore and wait for my approval.” You can also create, edit, complete, reopen, archive or delete tasks and change several at once.
- **Time and focus** — “Show today’s worklog and tell me whether I’m on a focus break.” To correct a time entry, distinguish _add 10 minutes_ from _set today’s total to 10 minutes_. Setting a total replaces the old value.
- **Projects and tags** — “Make a Launch project and a blue Review tag. Show me the proposed task moves first.”
- **Notes and routines** — “Write a project note with the release checklist. Show my repeat rules and habits, then record one glass of water for today.”

If an edit stops halfway through, check the app before asking again. Some changes may already have been saved. If a tool is missing, check its permission and reconnect the client. If the setup text contains a placeholder, substitute your saved key in the client’s private settings. All permissions together expose [52 tools](CUSTOM-REFERENCE.md#desktop-assistant-access).

To disconnect, turn off assistant access. Use **Replace access key** if you lose a key or want to revoke it, then reconnect only trusted clients. The app keeps these settings separate from your synced data. If you turn access back on later, check the permissions before reconnecting.

## Organize a task list

- **Find a task by ID.** Right-click a task in the list and choose **More → Copy task ID**. Press **Shift+F** and paste the full ID, including its original capitalization. You can also paste an ID from MCP or the local REST API. Clear the project or tag filter if the task belongs elsewhere.
- **Move a task to the backlog.** On a wide screen, use the six dots beside the task to drag it into the backlog. If the dots are hidden, drag from an empty part of the row.
- **Choose properties as you type.** In the add bar, type `+` for a project, `#` for a tag or `@` for a date. Use the arrow keys and **Tab** to pick a suggestion. Open **…** for any buttons that don’t fit.
- **Log something you already finished.** In the add bar, type `Call back 15m/15m ^d` and press **Enter**. The new task starts completed. Leave a space before `^d`.
- **Finish several matching tasks.** Press **Shift+F**, search for the tasks and use the completion control beside each result. On a touchscreen, hold the result to open its menu.
- **Keep a checklist in order.** Search Settings for **Keep completed tasks in place**. Turn it on to keep completed rows mixed with open rows in the list.
- **Open details with a click.** Search Settings for **Clicking a task** and enable the option. Press **Enter** on a focused row to rename it.
- **Add another tag.** Type `#` and an existing tag name at the end of a task title. Saving the title keeps the tags you assigned earlier.

### Give a task its first subtask

In a project list, drag _Check the slides_ over _Prepare demo_. When a strip with **+** appears below _Prepare demo_, drop the task on that strip. Expand the parent to check that _Check the slides_ is indented beneath it.

Use an ordinary task without children, a repeat rule or a linked issue. Try the project list if you usually work in a saved view, **Overdue** or **Later Today**. Check the schedule afterward, since converting a scheduled task can clear its time.

### Nest a step under a subtask

Focus _Check the slides_, press **Alt+A**, type _Verify the charts_ and press **Enter**. Expand _Check the slides_ to see the new step. Use **A** to add another task at the same level as the focused subtask.

If _Verify the charts_ already exists, move it just below _Check the slides_ and press **Alt+Shift+Right**. Press **Alt+Shift+Left** to move it back out. To give the step a different main task with no subtasks, drag it onto that task’s **+** strip.

The _Check the slides_ row includes time spent on _Verify the charts_. Open its details to see only the time you tracked on _Check the slides_. On v20.4.0 and earlier, both appear side by side under _Prepare demo_. See [Nest subtasks](docs/public/how-to/nest-subtasks.md) for what happens when you finish, move or delete a group.

### Duplicate a selection

Press **X** on each task you want to copy, then press **Ctrl+D** or choose **Actions → Duplicate**. In a manually ordered list, each copy appears just below its original. The originals stay selected.

If you select a parent and one of its subtasks, the subtask appears once inside the copied parent. Copying the subtask alone leaves its copy under the same parent.

### Clear work you decided against

Hold **Ctrl** and click the rows you want to select, or focus each one and press **X**. Click the row itself, away from **Play**. Choose **Actions → Won't do** on the selection bar. This marks the open tasks you chose and leaves completed tasks alone. The tasks remain in your history.

To reverse that decision for one task, use the [optional Won't do shortcut](#set-shortcuts-and-reminders) on its row.

### Filter by folder and change priority

Press **C** to open the filter, group and sort menu.

- Choose **Filter By → Folder** and pick a project folder. A folder such as _Clients_ includes projects inside its subfolders. The option appears once you have a project folder. Choose **No Filter** to see everything again.
- Choose **Group By → Priority**. Drag a task into a different priority group to change its priority, or into **No priority** to clear it. When adding a card in a priority view, the priority you set in the add bar carries over.

### Move a recurring task to a different project

Open the repeating task’s menu and choose **Move to project** or **Add to a project**. You can also edit the repeat rule and change **Project** directly, even between occurrences when there’s no open task. Check the destination before confirming. The move can include existing and archived occurrences as well as future copies.

### Finish a recurring task early

1. Open the project or tag and expand **Recurring Tasks**. The next dates appear in order. If there’s no open copy, **Search** also finds the series by title or notes.
2. Open the series. Below the next date, choose **Mark &lt;date&gt; done**. For a task scheduled every Friday, doing this on Thursday creates Friday’s copy already checked off.
3. To reopen that copy, clear its checkbox. It stays scheduled for Friday.

For a series that repeats **after I complete it**, you can finish early once a day while there’s no open copy. The next interval starts today. Reopening the task won’t restore the old date.

To reuse a checklist, edit the notes on one copy and choose **Use from now on** when prompted. Future copies start with the boxes unchecked. Copies you already completed keep their notes.

## Plan the week

In **Schedule → Month**, select today’s date or a future date to open its full schedule. On a phone, you can also tap the **+** count below the first task. To move a block in **Week**, press and hold it, then drag. The time range wraps in narrow columns so you can read the start time.

### Schedule a task without leaving the calendar

1. Open **Schedule → Week**. Select **Calendar week** to start the grid on your configured first day of the week.
2. Drag up or down across free time to draw a block in 15-minute steps. A click creates a 30-minute block. On a touchscreen, tap a free time instead.
3. Start typing a task title. Type **#** followed by part of a tag, or **+** followed by part of a project name. Pick the highlighted suggestion. For example, enter `Check slides #demo +Launch` using your own tag and project.
4. If the title matches an existing task, choose **Add new Task** below the suggestions to create a separate one. Choosing a suggested task moves it to this slot.
5. Drag the block from anywhere inside it. The spot you grabbed stays under the pointer. Resize the block to set its length, even if the timer ran over. Holding **Shift** while dropping over a timed block keeps the chosen day.

With a mouse you can also select the workday boundary rows and the last slot at 23:55. Touch input snaps to the same quarter hours across day columns.

If suggestions are missing, check **Settings → Tasks → Short Syntax**. Relative dates such as _tomorrow_ use local time across daylight saving changes.

### Move a task to another day

To record a missed date, pick a past day in the task’s schedule or deadline dialog. The task appears overdue. A time that has already passed won’t trigger a reminder.

With a mouse, open **Schedule → Month** and drag an open task onto another day. A task set for Tuesday at 14:00 with a 15-minute reminder moves to Thursday at 14:00 with a 13:45 reminder.

If the card stays put, check the destination and the type of task. Pick a future time that exists on that day. Month dragging is for ordinary top-level tasks. For a subtask, recurring task, linked issue or touch device, open the task to adjust its schedule.

### Work from Planner

Click a date in a column heading, or tap the month above the calendar on your phone. Pick a day from today through one year ahead to bring it into view.

Right-click a **deadline card** to open its task menu. On a regular Planner card, use your assigned **Edit title** shortcut. Close the details panel to return keyboard focus to the card. Completed cards stay readable.

If your day starts after midnight, the approaching-deadline badge now follows that day boundary. For example, a 01:00 deadline falls on the previous workday when you start the next day at 04:00.

## Set shortcuts and reminders

Use **Shift+I** to go to Inbox. To change the combination, search Settings for **Go to Inbox**.

Open **Settings → General → Keyboard Shortcuts**. These actions start without a key assigned. Choose a free combination for each one you want.

| Action                          | Where to use it                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Show/hide schedule panel**    | Open today’s schedule beside your current list. The separate **Go to Schedule** action opens the full page. |
| **Toggle task won't do status** | Focus a task to mark it **Won't do** or reverse that status.                                                |
| **Edit title**                  | With a Planner card focused, start editing its name.                                                        |

On a saved view, the default **W** shortcut focuses its first task and keeps the view open. If you’ve collapsed the sidebar, hover over an icon to see its name.

### Start a focus session

If you use the preparation screen, set **Preparation screen duration (seconds)** to a value from 1 to 60. The default is 5 seconds.

Open **Settings → Productivity → Focus Mode → Advanced Config**. Turn on **Open focus mode overlay when starting focus sessions**. Start a session to open the overlay automatically. Leave it off if you prefer the compact indicator.

When you skip a Flowtime break, check the timer before you resume work. Skipping that break leaves tracking paused. On Android, time past the end of a Pomodoro stays visible as overtime.

### Snooze a reminder on Android

Expand the notification. Choose **Snooze 10m** for a short delay, or **Snooze…** for **1 hour**, **3 hours** or **Tomorrow at 9:00 AM** in local time. In the app, handling one early reminder leaves the group actions available for the rest.

## Review habits and activity

Open **Habits** and select the **History** clock beside **Today**. Hover over a square or tap it to see what you recorded that day. Select **Weekly** to return to the week you were viewing. The [habit history guide](docs/public/how-to/review-your-habit-history.md) explains the colors, outlines and missed-goal dots.

For a timed habit, choose a **Habit goal reached sound** under **Settings → Tasks → Sound**. It plays when you reach the goal or the countdown ends. On desktop and web, allow notifications if you want an alert while another window has focus.

To count the same habit offline on two devices, install **20.4.0-custom.3 or later** on both. Tap the counter in the header. If you tap twice on your phone and once on your computer, syncing adds three to the total. The checkmark in the habit grid still switches between zero and one. [Sync before editing a habit or counting on a third device](CUSTOM-REFERENCE.md#habit-counts-on-two-devices).

To review work across projects, check the **Activity Heatmap**. A task counts when it is complete or has time recorded for that day. An untouched open task with zero time no longer makes a day look active.

## Keep files and links with a task

- **Attach a local file on desktop.** Focus the task and press **L**, or open **Links & Files**. Choose **File (opens in default system app)**, click the folder icon labeled **Browse**, select the file and save. The app stores a path. Moving the file can break the link, and syncing the task does not upload the file.
- **Turn an email into a task.** Drop an `.eml` file into the desktop app to create a task with notes and a link to the original email. Keep the original file where it is. A browser can read the dropped content without having a reusable local path.
- **Follow a link while editing a note.** Hover over the link for the shortcut, then **Ctrl+click** or **⌘+click** to open it. For a Markdown image with a set size, keep the dimensions on the same line as the image, as in `![Plan](plan.png =320x180)`.

## Connect other apps

With **sync.md**, leave a blank line before a paragraph that belongs between two checklists. Indent text under a task to make it a note. If you remove a task row by mistake, open **History → Recently deleted** to restore it within 30 days. A file with no task rows keeps the project intact. Delete the last task in the app. See the [Markdown examples and exceptions](packages/plugin-dev/sync-md/README.md#markdown-format).

Go to **Settings → Plugins** and use **Search plugins...** to narrow the list by name or description. Clear the search to see everything. To install several local plugins, choose **Install from file** and select the ZIP files together. Review each prompt. If one fails, check the filename in the error. Retry only the plugins that failed to install.

| When you use…                           | Try this                                                                                                                                                                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brain Dump                              | Enter one task per line. Create them together to keep the order you wrote.                                                                                                                                                                  |
| GitHub                                  | Use the issue import feature for large lists. It can fetch up to 1,000 matches. The interactive search shows only the first page. Narrow the filter if you need older issues.                                                               |
| GitLab                                  | Import an issue with an estimate. To keep later edits in sync, select a direction for the estimate field in the connection settings. The default is **Off**.                                                                                |
| Microsoft To Do                         | Open **Settings → Sync & Backup → Import/Export → Import from Microsoft To Do**. Choose whether to copy completed tasks and their dates. If you self-host, run this one-time import on desktop.                                             |
| Linear                                  | Choose a team and project from the lists. Enable **Skip issues in Linear’s Backlog status** to limit automatic imports. You can still find backlog issues manually.                                                                         |
| CalDAV and iCal                         | Paste a CalDAV server URL with or without the final slash. When you edit one date in a recurring iCal event, check that occurrence in the app. It should stay a single task.                                                                |
| A calendar with automatic time blocking | With the option enabled, give a new task or subtask a start time as you create it. Check the connected calendar for the block. A task imported from a calendar event already has a place on the calendar, so the app skips the extra block. |

In the issue provider settings, choose a default priority and whether undated issues go to **Today** or stay unscheduled. Backlog imports stay off **Today** until you plan them.

- **GitHub:** To bring in a parent issue and its direct children, enable **Import direct sub-issues from this repository as subtasks** before importing the parent. Children already imported stay where they are.
- **GitLab:** To copy labels into task tags, set **Tags** to **Pull**. A later label update can replace tags you added locally. Leave the setting off if you manage tags in the app.
- **CalDAV:** To send your date edits back to the server, choose **Push only** or **Both** for the schedule or deadline. Both fields default to **Pull only**.
- **Google Calendar:** On desktop, enable **Add tracked time to calendar**, then select a **Tracked time calendar**. When you stop or switch the primary timer, the app sends the task title, ID and session times to Google. It skips sessions under a minute and extra parallel timers.

In the issue panel and notes, icon buttons have descriptive labels for screen readers. Plugins can also read the sidebar structure and tell when a task was marked **Won't do**.

## Switch editions and keep your data

### Before changing installations

1. In your current app, open **Settings → Sync & Backup → Import/Export** and choose **Export Data**. Keep the full JSON backup somewhere safe. The anonymized export is for troubleshooting.
2. Let sync finish on every device. Quit the desktop app completely, including its tray icon, before starting the other edition. Keep a copy of the closed profile if you are switching desktop packages.
3. Open the new edition. Check a familiar project, a recent note and a task’s recorded time. If you see an empty workspace, check the profile and the sync account before making changes.

**Import from File replaces the current data and settings.** Use it to restore a backup deliberately. If the workspace already exists on your sync provider, connect to that provider and choose to download the existing data when prompted. Avoid uploading an empty workspace over a populated one.

| Edition                  | What to expect                                                                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linux or Windows desktop | The custom and original apps can share the existing profile under the same account and profile path. Sandboxed packages may use a different path. Run one edition at a time. |
| Android                  | The custom APK installs alongside the original app with its own storage. Set up sync in the custom app before relying on it.                                                 |
| Web                      | Each browser profile and site address has its own storage. The desktop app runs on its own, so you can leave the web version closed.                                         |

### Continue on another device

Before using **Finish Day** or archiving a task, let every device finish syncing. Archiving can discard changes such as notes or tracked time that another device hasn’t synced yet ([upstream #12930](https://github.com/super-productivity/super-productivity/issues/12930)).

With SuperSync, look for the other device’s tracking indicator in the header while this device is idle. Select its **Continue here** play button to start the primary task locally. If the button is missing, let the task sync to this device first. Check the old device before leaving it offline, especially if you were tracking more than one task.

You can view recorded time in the original app. To start a group of timers or use the extended assistant controls again, open the custom edition. Enable assistant access separately on each desktop you want to use.

## Recognize the smaller changes

- Hover over a task and its time stays visible. Scheduled dates, subtask totals and the Today sun have space beside their icons.
- With animations off, a completed checkbox appears immediately. Hidden completed subtasks take one line. Archiving finished tasks leaves an unrelated running timer alone.
- Click an icon field or start typing to see suggestions. When you create a new tag from a title, the confirmation gets keyboard focus. Search handles letters with combining marks more consistently.
- Success messages use the color set by your theme. Bringing the desktop window back keeps the size you chose.

## Related

- [Downloads and checksums](https://github.com/zombi-dev/super-productivity-custom/releases/latest)
- [Builds, assistant tools and the complete list of included changes](CUSTOM-REFERENCE.md)
- [How the fork checks for new upstream commits](CUSTOM-REFERENCE.md#upstream-commit-reviews)
