const request = require('supertest');
const { createApp } = require('../src/app');
const { closeDb, getDb } = require('../src/db');

process.env.NODE_ENV = 'test';
process.env.DB_PATH = ':memory:';

describe('tasks API', () => {
  const app = createApp();

  beforeEach(async () => {
    const db = await getDb();
    await db.run('DELETE FROM tasks');
  });

  afterAll(async () => {
    await closeDb();
  });

  test('creates and reads a task', async () => {
    const createResponse = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Study API basics',
        description: 'Practice CRUD endpoints',
        priority: 'high',
        status: 'pending',
        assigned_user: 'ana',
      })
      .expect(201);

    expect(createResponse.body.id).toBeDefined();
    expect(createResponse.body.title).toBe('Study API basics');

    const readResponse = await request(app)
      .get(`/api/tasks/${createResponse.body.id}`)
      .expect(200);

    expect(readResponse.body.assigned_user).toBe('ana');
  });

  test('filters tasks by status and priority', async () => {
    await request(app).post('/api/tasks').send({
      title: 'Low task',
      description: '',
      priority: 'low',
      status: 'done',
      assigned_user: 'luis',
    });

    const response = await request(app)
      .get('/api/tasks?status=done&priority=low')
      .expect(200);

    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body.every((task) => task.status === 'done' && task.priority === 'low')).toBe(true);
  });

  test('updates and deletes a task', async () => {
    const createResponse = await request(app).post('/api/tasks').send({
      title: 'Draft task',
      description: '',
      priority: 'medium',
      status: 'pending',
      assigned_user: 'maria',
    });

    await request(app)
      .put(`/api/tasks/${createResponse.body.id}`)
      .send({
        title: 'Updated task',
        description: 'Updated description',
        priority: 'high',
        status: 'in_progress',
        assigned_user: 'maria',
      })
      .expect(200);

    await request(app).delete(`/api/tasks/${createResponse.body.id}`).expect(204);
    await request(app).get(`/api/tasks/${createResponse.body.id}`).expect(404);
  });
});
