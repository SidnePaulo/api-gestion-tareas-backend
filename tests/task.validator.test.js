const { validateTask } = require('../src/validators/task.validator');

describe('validateTask', () => {
  test('accepts a valid task', () => {
    const errors = validateTask({
      title: 'Valid task',
      description: 'Optional description',
      priority: 'medium',
      status: 'pending',
      assigned_user: 'ana',
    });

    expect(errors).toEqual([]);
  });

  test('rejects missing and invalid fields', () => {
    const errors = validateTask({
      title: '',
      priority: 'urgent',
      status: 'started',
      assigned_user: '',
    });

    expect(errors).toContain('title is required');
    expect(errors).toContain('priority must be low, medium or high');
    expect(errors).toContain('status must be pending, in_progress or done');
    expect(errors).toContain('assigned_user is required');
  });
});
