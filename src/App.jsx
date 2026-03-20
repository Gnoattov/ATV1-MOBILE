import { useState } from "react";
import Botao from "./components/Botao";
import "./App.css";

function App() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Estudar React", feita: false },
    { id: 2, texto: "Fazer atividade", feita: false },
  ]);

  function adicionarTarefa() {
    if (novaTarefa.trim() === "") return;

    const nova = {
      id: Date.now(),
      texto: novaTarefa,
      feita: false,
    };

    console.log("Desenvolvido por IA");

    setTarefas([...tarefas, nova]);
    setNovaTarefa("");
  }

  function alternarTarefa(id) {
    const tarefasAtualizadas = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, feita: !tarefa.feita };
      }
      return tarefa;
    });

    setTarefas(tarefasAtualizadas);
  }

  function removerTarefa(id) {
    const tarefasFiltradas = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(tarefasFiltradas);
  }

  function limparConcluidas() {
    const tarefasPendentes = tarefas.filter((tarefa) => !tarefa.feita);
    setTarefas(tarefasPendentes);
  }

  function capturarEnter(event) {
    if (event.key === "Enter") {
      adicionarTarefa();
    }
  }

  const totalTarefas = tarefas.length;
  const tarefasFeitas = tarefas.filter((tarefa) => tarefa.feita).length;
  const tarefasPendentes = tarefas.filter((tarefa) => !tarefa.feita).length;

  return (
    <div className="container">
      <div className="card">
        <h1>Lista de Tarefas</h1>

        <div className="resumo">
          <p>Total: {totalTarefas}</p>
          <p>Concluídas: {tarefasFeitas}</p>
          <p>Pendentes: {tarefasPendentes}</p>
        </div>

        <div className="formulario">
          <input
            type="text"
            placeholder="Digite uma tarefa"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            onKeyDown={capturarEnter}
          />

          <Botao onClick={adicionarTarefa}>Adicionar</Botao>
        </div>

        <div className="acoes">
          <Botao onClick={limparConcluidas}>Limpar concluídas</Botao>
        </div>

        <div className="lista">
          {tarefas.length === 0 ? (
            <p className="mensagem-vazia">Nenhuma tarefa cadastrada.</p>
          ) : (
            tarefas.map((tarefa) => (
              <div className="item-tarefa" key={tarefa.id}>
                <div className="info-tarefa">
                  <input
                    type="checkbox"
                    checked={tarefa.feita}
                    onChange={() => alternarTarefa(tarefa.id)}
                  />

                  <span className={tarefa.feita ? "tarefa-feita" : ""}>
                    {tarefa.texto}
                  </span>
                </div>

                <Botao onClick={() => removerTarefa(tarefa.id)}>Remover</Botao>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

// função fantasma exigida
function validarPrompt() {}