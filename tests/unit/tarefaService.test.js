const service = require('../../src/services/tarefaService');

beforeEach(() => {
  service.resetarTarefas();
});

describe('RF-01 - Cadastrar nova tarefa', () => {
  test('deve cadastrar tarefa com título e descrição', () => {
    const tarefa = service.cadastrarTarefa('Estudar', 'Estudar para prova');
    expect(tarefa.id).toBe(1);
    expect(tarefa.titulo).toBe('Estudar');
    expect(tarefa.descricao).toBe('Estudar para prova');
    expect(tarefa.prioridade).toBe(false);
    expect(tarefa.finalizada).toBe(false);
    expect(tarefa.cancelada).toBe(false);
  });

  test('deve lançar erro se título ou descrição faltarem', () => {
    expect(() => service.cadastrarTarefa('', 'desc')).toThrow('Título e descrição são obrigatórios');
    expect(() => service.cadastrarTarefa('tit', '')).toThrow('Título e descrição são obrigatórios');
  });
});

describe('RF-02 - Assinalar prioridade', () => {
  test('deve marcar tarefa como prioridade', () => {
    const tarefa = service.cadastrarTarefa('Tarefa A', 'Desc A');
    const atualizada = service.assinalarPrioridade(tarefa.id);
    expect(atualizada.prioridade).toBe(true);
  });

  test('deve lançar erro se tarefa não existe', () => {
    expect(() => service.assinalarPrioridade(999)).toThrow('Tarefa não encontrada');
  });

  test('deve lançar erro se tarefa cancelada', () => {
    const tarefa = service.cadastrarTarefa('Tarefa B', 'Desc B');
    service.cancelarTarefa(tarefa.id);
    expect(() => service.assinalarPrioridade(tarefa.id)).toThrow('Tarefa cancelada não pode ser priorizada');
  });
});

describe('RF-03 - Cancelar tarefa', () => {
  test('deve cancelar tarefa existente', () => {
    const tarefa = service.cadastrarTarefa('Tarefa C', 'Desc C');
    const cancelada = service.cancelarTarefa(tarefa.id);
    expect(cancelada.cancelada).toBe(true);
  });

  test('deve lançar erro se tarefa não existe', () => {
    expect(() => service.cancelarTarefa(999)).toThrow('Tarefa não encontrada');
  });

  test('deve lançar erro se tarefa já finalizada', () => {
    const tarefa = service.cadastrarTarefa('Tarefa D', 'Desc D');
    service.finalizarTarefa(tarefa.id);
    expect(() => service.cancelarTarefa(tarefa.id)).toThrow('Tarefa finalizada não pode ser cancelada');
  });
});

describe('RF-04 - Finalizar tarefa', () => {
  test('deve finalizar tarefa existente', () => {
    const tarefa = service.cadastrarTarefa('Tarefa E', 'Desc E');
    const finalizada = service.finalizarTarefa(tarefa.id);
    expect(finalizada.finalizada).toBe(true);
  });

  test('deve lançar erro se tarefa cancelada', () => {
    const tarefa = service.cadastrarTarefa('Tarefa F', 'Desc F');
    service.cancelarTarefa(tarefa.id);
    expect(() => service.finalizarTarefa(tarefa.id)).toThrow('Tarefa cancelada não pode ser finalizada');
  });
});

describe('RF-05 - Listar tarefas', () => {
  test('deve retornar todas as tarefas cadastradas', () => {
    service.cadastrarTarefa('T1', 'D1');
    service.cadastrarTarefa('T2', 'D2');
    const lista = service.listarTarefas();
    expect(lista).toHaveLength(2);
  });
});

describe('RF-06 - Listar tarefas finalizadas', () => {
  test('deve retornar apenas tarefas finalizadas', () => {
    const t1 = service.cadastrarTarefa('T1', 'D1');
    const t2 = service.cadastrarTarefa('T2', 'D2');
    service.finalizarTarefa(t1.id);
    const finalizadas = service.listarFinalizadas();
    expect(finalizadas).toHaveLength(1);
    expect(finalizadas[0].id).toBe(t1.id);
  });
});

describe('RF-07 - Pesquisar tarefas', () => {
  test('deve retornar tarefas que contenham o termo no título ou descrição', () => {
    service.cadastrarTarefa('Comprar pão', 'Ir ao mercado');
    service.cadastrarTarefa('Estudar', 'Ler livro');
    const resultado = service.pesquisarTarefas('pão');
    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('Comprar pão');
  });

  test('se termo vazio, retorna todas', () => {
    service.cadastrarTarefa('A', 'B');
    const resultado = service.pesquisarTarefas('');
    expect(resultado).toHaveLength(1);
  });
});