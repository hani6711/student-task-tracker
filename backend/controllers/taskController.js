const supabase = require('../config/supabase');
const validateTask = require('../middleware/validateTask');

const TABLE = 'tasks';

// Database column names -> JSON field names used by the API
const toTask = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  priority: row.priority,
  dueDate: row.due_date,
  status: row.status,
  createdAt: row.created_at,
});

const isValidId = (id) => /^\d{1,15}$/.test(id);
const notFound = (res) => res.status(404).json({ message: 'Task not found' });
const invalid = (res, errors) => res.status(400).json({ message: errors.join(', '), errors });

async function getAll(req, res, next) {
  try {
    const { data, error } = await supabase.from(TABLE).select('*').order('id', { ascending: false });
    if (error) throw error;
    res.status(200).json(data.map(toTask));
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const { data, error } = await supabase.from(TABLE).select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json(toTask(data));
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const { errors, data: task } = validateTask(req.body);
    if (errors.length) return invalid(res, errors);
    const { data, error } = await supabase.from(TABLE).insert(task).select().single();
    if (error) throw error;
    res.status(201).json(toTask(data));
  } catch (err) {
    next(err);
  }
}

// Shared by PUT (full update) and PATCH (partial update)
const save = (partial) => async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const { errors, data: changes } = validateTask(req.body, { partial });
    if (errors.length) return invalid(res, errors);
    const { data, error } = await supabase
      .from(TABLE)
      .update(changes)
      .eq('id', req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json(toTask(data));
  } catch (err) {
    next(err);
  }
};

async function remove(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const { data, error } = await supabase.from(TABLE).delete().eq('id', req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json({ message: 'Task deleted', task: toTask(data) });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, replace: save(false), update: save(true), remove };
