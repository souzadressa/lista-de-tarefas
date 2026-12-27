// Lista de Tarefas
// Projeto em HTML, CSS e JavaScript: adicionar, concluir, remover
// e filtrar tarefas, com persistência no localStorage do navegador.

const formulario = document.getElementById("formulario");
const campoNovaTarefa = document.getElementById("nova-tarefa");
const lista = document.getElementById("lista");
const resumo = document.getElementById("resumo");
const botoesFiltro = document.querySelectorAll(".filtro");

// Recupera as tarefas salvas ou começa com a lista vazia
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
  lista.innerHTML = "";

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa) => {
    const item = document.createElement("li");
    if (tarefa.concluida) {
      item.classList.add("concluida");
    }

    const caixa = document.createElement("input");
    caixa.type = "checkbox";
    caixa.checked = tarefa.concluida;
    caixa.addEventListener("change", () => {
      tarefa.concluida = caixa.checked;
      salvar();
      renderizar();
    });

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.textContent = "✕";
    botaoRemover.title = "Remover tarefa";
    botaoRemover.addEventListener("click", () => {
      tarefas = tarefas.filter((itemTarefa) => itemTarefa.id !== tarefa.id);
      salvar();
      renderizar();
    });

    item.appendChild(caixa);
    item.appendChild(texto);
    item.appendChild(botaoRemover);
    lista.appendChild(item);
  });

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
  resumo.textContent =
    tarefas.length === 0
      ? "Nenhuma tarefa cadastrada."
      : `${pendentes} tarefa(s) pendente(s) de ${tarefas.length} no total.`;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const texto = campoNovaTarefa.value.trim();
  if (texto === "") {
    return;
  }

  tarefas.push({
    id: Date.now(),
    texto: texto,
    concluida: false,
  });

  campoNovaTarefa.value = "";
  salvar();
  renderizar();
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((item) => item.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtroAtual = botao.dataset.filtro;
    renderizar();
  });
});

renderizar();
