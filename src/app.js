import express from 'express';
import controller from './controllers/tarefaController.js';

import cors from 'cors';

const app = express();

const corsOptions = {
    origin: ['http://127.0.0.1:5500', 'http://localhost:3000'], // Permitir apenas a origem do front-end
    credentials: true, // Permitir envio de cookies/credenciais
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos permitidos
    allowedHeaders: ['Content-Type', 'Authorization'] // Cabeçalhos permitidos
};

app.use(cors(corsOptions));
app.use(express.json());

app.post('/tarefas', controller.cadastrar);
app.put('/tarefas/:id/prioridade', controller.priorizar);
app.delete('/tarefas/:id/cancelar', controller.cancelar);
app.put('/tarefas/:id/finalizar', controller.finalizar);
app.get('/tarefas', controller.listar);
app.get('/tarefas/finalizadas', controller.listarFinalizadas);
app.get('/tarefas/pesquisar', controller.pesquisar);

export default app;