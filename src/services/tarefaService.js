const Tarefa = require('../models/tarefaModel');

let tarefas = [];
let nextId = 1;

function cadastrarTarefa(titulo, descricao) {
  if (!titulo || !descricao) {
    throw new Error('Título e descrição são obrigatórios');
  }
  const nova = new Tarefa(nextId++, titulo, descricao);
  tarefas.push(nova);
  return nova;
}

function assinalarPrioridade(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) throw new Error('Tarefa não encontrada');
  if (tarefa.cancelada) throw new Error('Tarefa cancelada não pode ser priorizada');
  tarefa.prioridade = true;
  return tarefa;
}

function cancelarTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) throw new Error('Tarefa não encontrada');
  if (tarefa.finalizada) throw new Error('Tarefa finalizada não pode ser cancelada');
  tarefa.cancelada = true;
  return tarefa;
}

function finalizarTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) throw new Error('Tarefa não encontrada');
  if (tarefa.cancelada) throw new Error('Tarefa cancelada não pode ser finalizada');
  tarefa.finalizada = true;
  return tarefa;
}

function listarTarefas() {
  return tarefas;
}

function listarFinalizadas() {
  return tarefas.filter(t => t.finalizada === true);
}

function pesquisarTarefas(termo) {
  if (!termo) return tarefas;
  const lower = termo.toLowerCase();
  return tarefas.filter(t =>
    t.titulo.toLowerCase().includes(lower) ||
    t.descricao.toLowerCase().includes(lower)
  );
}

function resetarTarefas() {
  tarefas = [];
  nextId = 1;
}

module.exports = {
  cadastrarTarefa,
  assinalarPrioridade,
  cancelarTarefa,
  finalizarTarefa,
  listarTarefas,
  listarFinalizadas,
  pesquisarTarefas,
  resetarTarefas
};