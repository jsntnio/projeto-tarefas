const request = require('supertest');
const app = require('../../src/app');
const service = require('../../src/services/tarefaService');

beforeEach(() => {
  service.resetarTarefas();
});

describe('Testes de Integração - API de Tarefas', () => {
  test('POST /tarefas - deve criar uma nova tarefa', async () => {
    const res = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Integração', descricao: 'Teste integração' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.titulo).toBe('Integração');
  });

  test('PUT /tarefas/:id/prioridade - deve priorizar tarefa', async () => {
    const criar = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Priorizável', descricao: 'Desc' });
    const id = criar.body.id;
    const res = await request(app)
      .put(`/tarefas/${id}/prioridade`);
    expect(res.status).toBe(200);
    expect(res.body.prioridade).toBe(true);
  });

  test('DELETE /tarefas/:id/cancelar - deve cancelar tarefa', async () => {
    const criar = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Cancelável', descricao: 'Desc' });
    const id = criar.body.id;
    const res = await request(app)
      .delete(`/tarefas/${id}/cancelar`);
    expect(res.status).toBe(200);
    expect(res.body.cancelada).toBe(true);
  });

  test('PUT /tarefas/:id/finalizar - deve finalizar tarefa', async () => {
    const criar = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Finalizável', descricao: 'Desc' });
    const id = criar.body.id;
    const res = await request(app)
      .put(`/tarefas/${id}/finalizar`);
    expect(res.status).toBe(200);
    expect(res.body.finalizada).toBe(true);
  });

  test('GET /tarefas - deve listar todas as tarefas', async () => {
    await request(app).post('/tarefas').send({ titulo: 'T1', descricao: 'D1' });
    await request(app).post('/tarefas').send({ titulo: 'T2', descricao: 'D2' });
    const res = await request(app).get('/tarefas');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});