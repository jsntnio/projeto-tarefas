const request = require('supertest');
const app = require('../../src/app');
const service = require('../../src/services/tarefaService');

beforeEach(() => {
  service.resetarTarefas();
});

describe('Testes de Sistema - Cenários completos', () => {
  test('Fluxo de criação, priorização e finalização', async () => {
    const criar = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Sistema', descricao: 'Teste sistema' });
    const id = criar.body.id;

    await request(app).put(`/tarefas/${id}/prioridade`).expect(200);
    await request(app).put(`/tarefas/${id}/finalizar`).expect(200);

    const finalizadas = await request(app).get('/tarefas/finalizadas');
    expect(finalizadas.body).toHaveLength(1);
    expect(finalizadas.body[0].id).toBe(id);
    expect(finalizadas.body[0].prioridade).toBe(true);
    expect(finalizadas.body[0].finalizada).toBe(true);
  });

  test('Erro ao cancelar tarefa finalizada', async () => {
    const criar = await request(app)
      .post('/tarefas')
      .send({ titulo: 'Erro', descricao: 'Desc' });
    const id = criar.body.id;
    await request(app).put(`/tarefas/${id}/finalizar`).expect(200);
    const res = await request(app).delete(`/tarefas/${id}/cancelar`);
    expect(res.status).toBe(400);
    expect(res.body.erro).toMatch(/finalizada/);
  });

  test('Pesquisa retorna apenas tarefas com termo', async () => {
    await request(app).post('/tarefas').send({ titulo: 'Estudar JS', descricao: 'Livro' });
    await request(app).post('/tarefas').send({ titulo: 'Comprar leite', descricao: 'Mercado' });
    const res = await request(app).get('/tarefas/pesquisar?termo=JS');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].titulo).toContain('JS');
  });

  test('Lista reflete alterações de prioridade e cancelamento', async () => {
    const t1 = await request(app).post('/tarefas').send({ titulo: 'A', descricao: 'A' });
    const t2 = await request(app).post('/tarefas').send({ titulo: 'B', descricao: 'B' });
    await request(app).put(`/tarefas/${t1.body.id}/prioridade`).expect(200);
    await request(app).delete(`/tarefas/${t2.body.id}/cancelar`).expect(200);

    const lista = await request(app).get('/tarefas');
    const priorizada = lista.body.find(t => t.id === t1.body.id);
    const cancelada = lista.body.find(t => t.id === t2.body.id);
    expect(priorizada.prioridade).toBe(true);
    expect(cancelada.cancelada).toBe(true);
  });

  test('Listar finalizadas separa corretamente', async () => {
    await request(app).post('/tarefas').send({ titulo: 'Fazer', descricao: 'Fazer algo' });
    const t2 = await request(app).post('/tarefas').send({ titulo: 'Feito', descricao: 'Feito' });
    await request(app).put(`/tarefas/${t2.body.id}/finalizar`).expect(200);

    const finalizadas = await request(app).get('/tarefas/finalizadas');
    const todas = await request(app).get('/tarefas');
    expect(finalizadas.body).toHaveLength(1);
    expect(todas.body).toHaveLength(2);
    expect(todas.body.filter(t => t.finalizada)).toHaveLength(1);
  });
});