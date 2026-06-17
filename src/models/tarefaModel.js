class Tarefa {
  constructor(id, titulo, descricao, prioridade = false, finalizada = false, cancelada = false) {
    this.id = id;
    this.titulo = titulo;
    this.descricao = descricao;
    this.prioridade = prioridade;
    this.finalizada = finalizada;
    this.cancelada = cancelada;
  }
}

module.exports = Tarefa;