const priorities = ['low', 'medium', 'high'];
const statuses = ['pending', 'in_progress', 'done'];

function validateTask(body, partial = false) {
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (!body.title || typeof body.title !== 'string') errors.push('title is required');
  }

  if (!partial || body.priority !== undefined) {
    if (!priorities.includes(body.priority)) errors.push('priority must be low, medium or high');
  }

  if (!partial || body.status !== undefined) {
    if (!statuses.includes(body.status)) errors.push('status must be pending, in_progress or done');
  }

  if (!partial || body.assigned_user !== undefined) {
    if (!body.assigned_user || typeof body.assigned_user !== 'string') errors.push('assigned_user is required');
  }

  return errors;
}

module.exports = { validateTask };
