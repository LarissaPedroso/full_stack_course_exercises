let listElement = document.querySelector("#app ul");
let inputElement = document.querySelector("#app input");
let buttonElement = document.querySelector("#app button");

let tarefas = JSON.parse(localStorage.getItem("@listaTarefas")) || [];

function renderTarefas() {
  listElement.innerHTML = "";
  //map: forma de percorrer todos os elementos tipo um for/while
  //Para cada item do array, executa a função (todo) => { ... }.
  //O parâmetro todo representa uma tarefa da lista.
  tarefas.map((todo) => {
    let liElement = document.createElement("li"); //cria um item na lista
    let tarefaText = document.createTextNode(todo); //Cria um nó de texto com o conteúdo da tarefa (todo)

    let linkElement = document.createElement("a"); //cria um link
    linkElement.setAttribute("href", "#"); //link clicavel sem redirecionar

    let linkText = document.createTextNode("Excluir"); //nome do link
    linkElement.appendChild(linkText); //coloca dentro do linkElement o linkText

    let posicao = tarefas.indexOf(todo); //descobre a posicao da tarefa atual (0,1,2..)

    linkElement.setAttribute("onclick", `deletarTarefa(${posicao})`); //Quando clicar em "Excluir", vai chamar a função deletarTarefa(posicao), passando a posição da tarefa no array.

    liElement.appendChild(tarefaText); //adiciona a tarefa como um item da lista
    liElement.appendChild(linkElement); //adiciona o link(excluir) a um item da lista
    listElement.appendChild(liElement); //adiciona todos os itens a lista
  });
}

renderTarefas();

function adicionarTarefas() {
  if (inputElement.value === "") {
    alert("Digite alguma tarefa");
    return false;
  } else {
    let novaTarefa = inputElement.value;

    tarefas.push(novaTarefa);
    inputElement.value = ""; //limpar o input

    renderTarefas();
    //porque devo chamar o renderTarefas? O array tarefas foi atualizado, mas a tela não.
    //O renderTarefas() reconstrói a lista no HTML, garantindo que a interface e o array fiquem sincronizados.
    salvarDados();
  }
}

buttonElement.onclick = adicionarTarefas;

function deletarTarefa(posi) {
  tarefas.splice(posi, 1); //remove 1 item
  renderTarefas();
  salvarDados();
}

function salvarDados() {
  localStorage.setItem("@listaTarefas", JSON.stringify(tarefas)); //salvar as informacoes no navegador
}
