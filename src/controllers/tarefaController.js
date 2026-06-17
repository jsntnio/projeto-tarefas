const service = require('../services/tarefaService');

function cadastrar(req, res) {
  try {
    const { titulo, descricao } = req.body;
    const tarefa = service.cadastrarTarefa(titulo, descricao);
    res.status(201).json(tarefa);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
}

function priorizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const tarefa = service.assinalarPrioridade(id);
    res.json(tarefa);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
}

function cancelar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const tarefa = service.cancelarTarefa(id);
    res.json(tarefa);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
}

function finalizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const tarefa = service.finalizarTarefa(id);
    res.json(tarefa);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
}

function listar(req, res) {
  const tarefas = service.listarTarefas();
  res.json(tarefas);
}

function listarFinalizadas(req, res) {
  const tarefas = service.listarFinalizadas();
  res.json(tarefas);
}

function pesquisar(req, res) {
  const { termo } = req.query;
  const resultado = service.pesquisarTarefas(termo);
  res.json(resultado);
}

module.exports = {
  cadastrar,
  priorizar,
  cancelar,
  finalizar,
  listar,
  listarFinalizadas,
  pesquisar
};