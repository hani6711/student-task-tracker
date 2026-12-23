const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'Done'];

// Accepts only real calendar dates written as YYYY-MM-DD (rejects 2026-02-30)
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/**
 * Checks a request body. With partial = true (PATCH) only the fields that were
 * sent are checked. Returns { errors, data } where data uses database columns.
 */
function validateTask(body, { partial = false } = {}) {
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const errors = [];
  const data = {};
  const has = (key) => input[key] !== undefined;

  if (!partial || has('title')) {
    const title = typeof input.title === 'string' ? input.title.trim() : '';
    if (!title) errors.push('Title is required');
    else if (title.length > 100) errors.push('Title must be 100 characters or fewer');
    else data.title = title;
  }

  if (has('description')) {
    if (typeof input.description !== 'string') errors.push('Description must be text');
    else data.description = input.description.trim();
  } else if (!partial) {
    data.description = '';
  }

  if (!partial || has('priority')) {
    if (!PRIORITIES.includes(input.priority)) errors.push('Priority must be Low, Medium or High');
    else data.priority = input.priority;
  }

  if (!partial || has('dueDate')) {
    if (!isValidDate(input.dueDate)) errors.push('Due date must be a valid date (YYYY-MM-DD)');
    else data.due_date = input.dueDate;
  }

  if (has('status')) {
    if (!STATUSES.includes(input.status)) errors.push('Status must be Pending or Done');
    else data.status = input.status;
  } else if (!partial) {
    data.status = 'Pending';
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push('Send at least one field to update');
  }

  return { errors, data };
}

module.exports = validateTask;
