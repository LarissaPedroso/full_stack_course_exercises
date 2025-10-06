//setInterval (a cada seg ele irá fazer alguma açao)

function acao() {
  document.writeln("Executando... <br/>");
}

setInterval(acao, 1000);

// outra forma do setInterval

// setInterval(() => {document.writeln("Executando!!! <br/>");}, 1000) // se chama uma funcao anônima, pois não tem nome

//setTimeout (vai realizar a acao depois de tantos segundos e irá realizar apenas uma vez)

setTimeout(acao, 2000);
