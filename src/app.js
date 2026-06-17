const express = require('express');
const controller = require('./controllers/tarefaController');

const app = express();
app.use(express.json());

app.post('/tarefas', controller.cadastrar);
app.put('/tarefas/:id/prioridade', controller.priorizar);
app.delete('/tarefas/:id/cancelar', controller.cancelar);
app.put('/tarefas/:id/finalizar', controller.finalizar);
app.get('/tarefas', controller.listar);
app.get('/tarefas/finalizadas', controller.listarFinalizadas);
app.get('/tarefas/pesquisar', controller.pesquisar);

module.exports = app;