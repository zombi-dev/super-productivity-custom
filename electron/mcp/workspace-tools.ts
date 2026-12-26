import {
  ToolSpec,
  RendererRequest,
  READ_ONLY_HINTS,
  UNTRUSTED_NOTE,
  describeTool,
  invalid,
  ok,
  fail,
  findUnknownArg,
  optionalId,
  optionalIdList,
  isRecord,
  forwardSafely,
  isToolResult,
  MAX_RESPONSE_BYTES,
  byteLength,
  fitToResponseCap,
  toTaskSummary,
} from './mcp-tool-kit';

// Only fixed routes reach the renderer. The scope never provides a generic HTTP
// proxy, plugin execution, filesystem access, sync keys or credential settings.
interface Field {
  type: string | string[];
  description?: string;
  enum?: readonly string[];
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  items?: Field;
  uniqueItems?: boolean;
  maxItems?: number;
}
type Fields = Record<string, Field>;
const id: Field = { type: 'string', pattern: '^[A-Za-z0-9_-]{1,200}$' };
const ids: Field = { type: 'array', items: id, maxItems: 100, uniqueItems: true };
const flag: Field = { type: 'boolean' };
const title: Field = { type: 'string', minLength: 1, maxLength: 500 };
const text: Field = { type: 'string', maxLength: 65536 };
const day: Field = {
  type: 'string',
  pattern: '^\\d{4}-\\d{2}-\\d{2}$',
  description: 'YYYY-MM-DD',
};
const nullableDay: Field = { ...day, type: ['string', 'null'] };
const integer = (minimum = 0, maximum = Number.MAX_SAFE_INTEGER): Field => ({
  type: 'integer',
  minimum,
  maximum,
});
const timestamp: Field = {
  ...integer(1, 8640000000000000),
  type: ['integer', 'null'],
  description: 'Unix milliseconds or null to clear',
};
const choice = (...values: string[]): Field => ({ type: 'string', enum: values });
const page = { offset: integer(), limit: integer(1, 100) };
const taskFields = {
  title,
  notes: text,
  isDone: flag,
  timeEstimate: integer(),
  projectId: id,
  tagIds: ids,
  dueDay: nullableDay,
  dueWithTime: timestamp,
  deadlineDay: nullableDay,
  deadlineWithTime: timestamp,
  deadlineRemindAt: timestamp,
  isBacklog: flag,
  priority: choice('low', 'medium', 'high'),
};
const repeatFields = {
  quickSetting: choice(
    'DAILY',
    'WEEKLY_CURRENT_WEEKDAY',
    'MONTHLY_CURRENT_DATE',
    'MONTHLY_FIRST_DAY',
    'MONTHLY_LAST_DAY',
    'MONTHLY_NTH_WEEKDAY',
    'MONDAY_TO_FRIDAY',
    'YEARLY_CURRENT_DATE',
    'CUSTOM',
  ),
  startDate: day,
  repeatCycle: choice('DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'),
  repeatEvery: integer(1),
  monday: flag,
  tuesday: flag,
  wednesday: flag,
  thursday: flag,
  friday: flag,
  saturday: flag,
  sunday: flag,
  skipOverdue: flag,
  repeatFromCompletionDate: flag,
  isPaused: flag,
  repeatUntilDay: nullableDay,
};
const habitFields = {
  title,
  icon: title,
  isEnabled: flag,
  isHideButton: flag,
  isTrackStreaks: flag,
  streakMinValue: integer(1),
  streakDirection: choice('build', 'avoid'),
  streakWeeklyFrequency: integer(1, 7),
};
const filters = {
  projectId: id,
  tagId: id,
  query: title,
  source: choice('active', 'archived', 'all'),
};

const valid = (field: Field, value: unknown): boolean => {
  if (value === null) return Array.isArray(field.type) && field.type.includes('null');
  if (field === id)
    return (
      typeof optionalId({ value }, 'value') === 'string' &&
      !Object.hasOwn(Object.prototype, value as string) &&
      value !== 'prototype'
    );
  if (field === ids)
    return (
      Array.isArray(optionalIdList({ value }, 'value', 100)) &&
      (value as string[]).every((v) => valid(id, v))
    );
  const type = Array.isArray(field.type) ? field.type[0] : field.type;
  if (type === 'boolean') return typeof value === 'boolean';
  if (type === 'integer')
    return (
      typeof value === 'number' &&
      Number.isSafeInteger(value) &&
      value >= (field.minimum ?? 0) &&
      value <= (field.maximum ?? Number.MAX_SAFE_INTEGER)
    );
  return (
    typeof value === 'string' &&
    value.trim().length >= (field.minLength ?? 0) &&
    value.length <= (field.maxLength ?? 65536) &&
    (!field.pattern || new RegExp(field.pattern).test(value)) &&
    (!field.enum || field.enum.includes(value))
  );
};

type Method = RendererRequest['method'];
// Responses from the REST API can contain more information than the assistant
// needs (attachment paths, provider config, raw issue data). Project explicitly.
const projectFields = [
  'id',
  'title',
  'icon',
  'color',
  'isArchived',
  'isEnableBacklog',
  'taskIds',
  'backlogTaskIds',
];
const taskDetails = [
  'archived',
  'restored',
  'notes',
  'timeSpentOnDay',
  'subTaskIds',
  'created',
  'doneOn',
  'wontDoOn',
  'repeatCfgId',
  'deadlineRemindAt',
  'priority',
];
const pick = (obj: Record<string, unknown>, keys: string[]): Record<string, unknown> =>
  Object.fromEntries(
    keys.filter((key) => Object.hasOwn(obj, key)).map((key) => [key, obj[key]]),
  );
const project = (path: string, data: unknown): unknown => {
  if (!isRecord(data)) return data;
  if (data.deleted === true) return pick(data, ['deleted', 'id']);
  if (path.startsWith('/tasks'))
    return { ...toTaskSummary(data), ...pick(data, taskDetails) };
  if (path.startsWith('/projects') || path.startsWith('/tags'))
    return pick(data, projectFields);
  if (path.startsWith('/task-repeat-cfgs'))
    return pick(data, [
      'id',
      'title',
      ...(path.endsWith('/:id') ? ['notes'] : []),
      'projectId',
      'tagIds',
      'timeEstimate',
      'lastTaskCreationDay',
      ...Object.keys(repeatFields),
    ]);
  if (path.startsWith('/notes'))
    return pick(data, [
      'id',
      'projectId',
      'content',
      'isPinnedToToday',
      'created',
      'modified',
    ]);
  if (path.startsWith('/simple-counters'))
    return pick(data, [
      'id',
      'type',
      'isOn',
      'countOnDay',
      'streakMode',
      'streakWeekDays',
      ...Object.keys(habitFields),
    ]);
  if (path === '/status')
    return pick(data, [
      'currentTaskId',
      'taskCount',
      'todayStr',
      'trackingOnOtherDevice',
    ]);
  return data;
};

const route = (
  name: string,
  description: string,
  method: Method,
  path: string,
  fields: Fields = {},
  required: string[] = [],
  preset: Record<string, unknown> = {},
): ToolSpec => {
  const read = method === 'GET';
  const byId = path.includes('/:id');
  const properties = byId ? { id, ...fields } : fields;
  const keys = byId ? ['id', ...required] : required;
  return {
    scope: 'workspace:manage',
    definition: {
      name,
      description: description + ' ' + UNTRUSTED_NOTE,
      ...describeTool(
        name.replaceAll('_', ' '),
        read
          ? READ_ONLY_HINTS
          : {
              readOnly: false,
              destructive: true,
              idempotent: false,
              openWorld: true,
            },
      ),
      inputSchema: {
        type: 'object',
        properties,
        required: keys,
        additionalProperties: false,
      },
    },
    run: async (args, _scopes, forward, getScopes) => {
      const unknown = findUnknownArg(args, Object.keys(properties));
      if (unknown) return invalid(unknown);
      for (const key of keys)
        if (!Object.hasOwn(args, key)) return invalid('Missing ' + key);
      for (const [key, value] of Object.entries(args)) {
        if (!valid(properties[key], value)) return invalid('Invalid ' + key);
      }
      const { id: entityId, offset = 0, limit = 50, ...params } = args;
      const payload = { ...params, ...preset };
      if (
        path.startsWith('/tasks') &&
        Array.isArray(payload.tagIds) &&
        payload.tagIds.includes('TODAY')
      )
        return invalid('Use dueDay to plan for Today');
      if (
        path.startsWith('/tasks') &&
        method === 'PATCH' &&
        Object.hasOwn(payload, 'title')
      )
        payload.isIgnoreShortSyntax = true;
      if (method === 'PATCH' && !Object.keys(payload).length)
        return invalid('Provide a change');
      const request: RendererRequest = {
        method,
        path: byId ? path.replace(':id', String(entityId)) : path,
        source: 'mcp',
        ...(read
          ? {
              query: Object.fromEntries(
                Object.entries(payload).map(([k, v]) => [k, String(v)]),
              ),
            }
          : { body: payload }),
      };
      try {
        const reply = await forward(request);
        if (!getScopes().includes('workspace:manage')) {
          return read
            ? fail('NOT_PERMITTED', 'Access was revoked.')
            : fail(
                'OUTCOME_UNKNOWN',
                'Access changed. Check before repeating this write.',
              );
        }
        if ('error' in reply.body) {
          const code = reply.body.error.code;
          return fail(
            /^[A-Z_]{1,64}$/.test(code) ? code : 'REQUEST_FAILED',
            'The app rejected this operation. Check the fields, target and current app state.',
          );
        }
        const data = reply.body.data;
        if (Array.isArray(data)) {
          const start = Number(offset);
          const slice = data
            .slice(start, start + Number(limit))
            .map((row) => project(path, row));
          const items = fitToResponseCap(slice, (entries) => ({
            items: entries,
            total: data.length,
            nextOffset: data.length,
          }));
          if (slice.length && !items.length)
            return fail('TOO_LARGE', 'The first result is too large.');
          const next = start + items.length;
          return ok({
            items,
            total: data.length,
            nextOffset: next < data.length ? next : null,
          });
        }
        const result = { result: project(path, data) ?? null };
        if (byteLength(result) > MAX_RESPONSE_BYTES)
          return read
            ? fail('TOO_LARGE', 'The response is too large.')
            : ok({ saved: true, omitted: true });
        return ok(result);
      } catch {
        return read
          ? fail('APP_UNAVAILABLE', 'The app did not respond.')
          : fail(
              'OUTCOME_UNKNOWN',
              'Check app state before retrying. The write may have succeeded.',
            );
      }
    },
  };
};

const crud = (
  name: string,
  path: string,
  fields: Fields,
  required: string[],
  extraCreate: Fields = {},
  query: Fields = {},
  extraUpdate: Fields = {},
): ToolSpec[] => {
  return [
    route(
      'list_' + name + 's',
      'List ' + name + 's. Follow nextOffset for additional pages.',
      'GET',
      path,
      { ...query, ...page },
    ),
    route('get_' + name, 'Get one ' + name + ' by id.', 'GET', path + '/:id'),
    route(
      'create_' + name,
      'Create a ' + name + '.',
      'POST',
      path,
      { ...fields, ...extraCreate },
      required,
    ),
    route(
      'update_' + name,
      'Edit the supplied fields of a ' + name + '.',
      'PATCH',
      path + '/:id',
      { ...fields, ...extraUpdate },
    ),
    route(
      'delete_' + name,
      'Delete a ' + name + ' by id. This can remove its history.',
      'DELETE',
      path + '/:id',
    ),
  ];
};

// Sequential updates reuse the same renderer validation as a single edit.
// Each task is an independent operation. On failure report the exact boundary
// instead of implying a transaction or retrying possibly committed writes.
const editTask = route(
  'update_task',
  'Edit only supplied fields. Use milliseconds for time, null to clear dates and tagIds to replace tags.',
  'PATCH',
  '/tasks/:id',
  taskFields,
);
const bulkEdit: ToolSpec = {
  scope: 'workspace:manage',
  definition: {
    name: 'bulk_update_tasks',
    ...describeTool('Edit multiple tasks', {
      readOnly: false,
      destructive: true,
      idempotent: false,
      openWorld: true,
    }),
    description:
      'Apply the same edit to 1–100 distinct tasks. Set isDone to complete or reopen, dueDay to plan, projectId to move, or isBacklog to change lists. Stops on first failure and reports finished ids. Changes are not atomic.',
    inputSchema: {
      type: 'object',
      properties: { ids, ...taskFields },
      required: ['ids'],
      additionalProperties: false,
    },
  },
  run: async (args, scopes, forward, getScopes) => {
    const taskIds = optionalIdList(args, 'ids', 100);
    if (
      !Array.isArray(taskIds) ||
      !taskIds.length ||
      taskIds.some((item) => !valid(id, item))
    )
      return invalid('Provide 1 to 100 distinct task ids');
    const unknown = findUnknownArg(args, ['ids', ...Object.keys(taskFields)]);
    if (unknown) return invalid(unknown);
    const fields = { ...args };
    delete fields.ids;
    if (!Object.keys(fields).length) return invalid('Provide a change');
    const completedIds: string[] = [];
    for (const taskId of taskIds) {
      if (!getScopes().includes('workspace:manage'))
        return fail(
          'ACCESS_CHANGED',
          'Stopped after ' +
            completedIds.length +
            ' confirmed updates. Check state before retrying.',
        );
      const reply = await editTask.run(
        { ...fields, id: taskId },
        scopes,
        forward,
        getScopes,
      );
      if (reply.isError) {
        if (!getScopes().includes('workspace:manage'))
          return fail('ACCESS_CHANGED', 'Check task status before retrying.');
        return {
          ...ok({ completedIds, failedId: taskId, reason: reply.content[0].text }),
          isError: true,
        };
      }
      completedIds.push(taskId);
    }
    return ok({ completedIds });
  },
};

const worklog: ToolSpec = {
  scope: 'workspace:manage',
  definition: {
    name: 'get_worklog',
    ...describeTool('Get worklog', READ_ONLY_HINTS),
    description:
      'Sum recorded task milliseconds by day over an inclusive date range. Counts leaf tasks only, including archived and completed tasks. Concurrent work counts once per task. ' +
      UNTRUSTED_NOTE,
    inputSchema: {
      type: 'object',
      properties: { from: day, to: day, projectId: id, tagId: id },
      required: ['from', 'to'],
      additionalProperties: false,
    },
  },
  run: async (args, _scopes, forward) => {
    const unknown = findUnknownArg(args, ['from', 'to', 'projectId', 'tagId']);
    if (unknown) return invalid(unknown);
    const { from, to } = args;
    if (
      typeof from !== 'string' ||
      typeof to !== 'string' ||
      !valid(day, from) ||
      !valid(day, to) ||
      from > to ||
      [from, to].some(
        (d) =>
          !Number.isFinite(Date.parse(d)) || new Date(d).toISOString().slice(0, 10) !== d,
      ) ||
      Date.parse(to) - Date.parse(from) > 3660 * 86400000
    )
      return invalid('Use an ordered range up to ten years');
    const query: Record<string, string> = { source: 'all', includeDone: 'true' };
    for (const key of ['projectId', 'tagId']) {
      if (args[key] === undefined) continue;
      if (!valid(id, args[key])) return invalid('Invalid ' + key);
      query[key] = String(args[key]);
    }
    const reply = await forwardSafely(forward, {
      method: 'GET',
      path: '/tasks',
      query,
      source: 'mcp',
    });
    if (isToolResult(reply)) return reply;
    if (!reply.body.ok || !Array.isArray(reply.body.data))
      return fail('READ_FAILED', 'Cannot read worklog');
    const days: Record<string, number> = {};
    let totalMs = 0;
    for (const task of reply.body.data) {
      if (
        !isRecord(task) ||
        !isRecord(task.timeSpentOnDay) ||
        (Array.isArray(task.subTaskIds) && task.subTaskIds.length)
      )
        continue;
      for (const [date, ms] of Object.entries(task.timeSpentOnDay)) {
        if (
          !valid(day, date) ||
          date < from ||
          date > to ||
          typeof ms !== 'number' ||
          !Number.isFinite(ms)
        )
          continue;
        days[date] = (days[date] ?? 0) + ms;
        totalMs += ms;
      }
    }
    return ok({ from, to, days, totalMs });
  },
};

export const workspaceTools: ToolSpec[] = [
  route(
    'get_workspace_status',
    'Read the logical day, count, current task id and remote tracking status.',
    'GET',
    '/status',
  ),
  route(
    'get_focus',
    'Read focus, break, cycle and session timer state.',
    'GET',
    '/focus',
  ),
  route(
    'search_tasks',
    'Search active and archived tasks with full notes and daily time. Use tagId TODAY. Follow nextOffset.',
    'GET',
    '/tasks',
    { ...filters, includeDone: flag, ...page },
  ),
  route(
    'get_task_details',
    'Read a task with notes, priority, subtask ids, dates and daily totals.',
    'GET',
    '/tasks/:id',
  ),
  route(
    'create_task_detailed',
    'Create a literal task with explicit dates, priority, backlog or notes. Set parentId for a subtask. Estimates use milliseconds.',
    'POST',
    '/tasks',
    { ...taskFields, parentId: id },
    ['title'],
    { isIgnoreShortSyntax: true },
  ),
  editTask,
  bulkEdit,
  worklog,
  route('complete_task', 'Mark a task done.', 'PATCH', '/tasks/:id', {}, [], {
    isDone: true,
  }),
  route('reopen_task', 'Mark a completed task open.', 'PATCH', '/tasks/:id', {}, [], {
    isDone: false,
  }),
  route('archive_task', 'Archive a task.', 'POST', '/tasks/:id/archive'),
  route('restore_task', 'Restore an archived task.', 'POST', '/tasks/:id/restore'),
  route('delete_task', 'Delete the task including its subtasks.', 'DELETE', '/tasks/:id'),
  route(
    'log_time',
    'Add duration milliseconds on the given date, up to one day.',
    'POST',
    '/tasks/:id/time',
    { duration: integer(1, 86400000), date: day },
    ['duration', 'date'],
  ),
  route(
    'set_daily_time',
    'Replace the task total for a date in milliseconds. Zero clears the day.',
    'PUT',
    '/tasks/:id/time',
    { duration: integer(0, 86400000), date: day },
    ['duration', 'date'],
  ),
  route(
    'list_running_timers',
    'List the primary and additional running timers on this device.',
    'GET',
    '/assistant/timers',
  ),
  route(
    'start_parallel_timer',
    'Start one open leaf task while keeping the others running. Each timer gets the full elapsed time.',
    'POST',
    '/assistant/timers/:id',
  ),
  route(
    'stop_timer',
    'Stop only this timer and keep other timers running.',
    'DELETE',
    '/assistant/timers/:id',
  ),
  route(
    'list_project_details',
    'Read project lists, backlog order and task ids.',
    'GET',
    '/projects',
    { ...page },
  ),
  route(
    'create_project',
    'Create a project.',
    'POST',
    '/projects',
    { title, icon: title },
    ['title'],
  ),
  route(
    'update_project',
    'Rename a project or change its icon.',
    'PATCH',
    '/projects/:id',
    { title, icon: title },
  ),
  route('delete_project', 'Delete an empty project.', 'DELETE', '/projects/:id'),
  route('get_tag', 'Get a tag and its color.', 'GET', '/tags/:id'),
  route(
    'create_tag',
    'Create a tag with an optional hex color.',
    'POST',
    '/tags',
    { title, icon: title, color: title },
    ['title'],
  ),
  route('update_tag', 'Rename a tag, set its hex color or icon.', 'PATCH', '/tags/:id', {
    title,
    icon: title,
    color: title,
  }),
  route('delete_tag', 'Delete an unused tag.', 'DELETE', '/tags/:id'),
  ...crud(
    'note',
    '/notes',
    { content: text, projectId: id, isPinnedToToday: flag },
    ['content'],
    {},
    { projectId: id },
  ),
  ...crud(
    'repeat_rule',
    '/task-repeat-cfgs',
    repeatFields,
    ['taskId'],
    { taskId: id },
    { projectId: id },
    {
      title: { ...title, description: 'Title for future instances only.' },
      notes: {
        ...text,
        description: 'Notes for future instances only. An empty string clears them.',
      },
    },
  ),
  ...crud('habit', '/simple-counters', habitFields, ['title'], {
    type: choice('ClickCounter', 'StopWatch'),
  }),
  route(
    'set_habit_value',
    'Set a daily habit value. StopWatch values are milliseconds.',
    'PUT',
    '/simple-counters/:id/value',
    { date: day, value: integer() },
    ['value'],
  ),
  route(
    'increment_habit',
    'Increment a click counter for today.',
    'POST',
    '/simple-counters/:id/increment',
    { by: integer(1) },
  ),
];
