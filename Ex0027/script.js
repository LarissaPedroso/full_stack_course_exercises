var area = document.getElementById("area");

function entrar() {
  var nome = prompt("Digite seu nome");

  if (nome === "" || nome === null) {
    alert("Ops algo deu errado");
    area.innerHTML = "Clique no botão para acessar...";
  } else {
    area.innerHTML = "Bem vindo " + nome + " ";

    let botaoSair = document.createElement("button"); //criar uma tag html no js
    botaoSair.innerText = "Sair da conta"; // Define o texto que irá aparecer no botão
    botaoSair.onclick = sair; // define a ação do botão ao ser clicado, no caso está chamando a function sair
    // quando passamos a função com o () ela roda agora e nao quando clicar no botao, quando queremos que uma função seja chamada no evento não usamos o ()

    area.appendChild(botaoSair); //Adicionamos o botão sair dentro do elemento area, como último 'filho'
  }
}

function sair() {
  alert("Até mais!");
  area.innerHTML = "Você saiu!";
}
