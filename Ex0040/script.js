// Operator Rest
// Usamos ele quando nao sabemos a quantidade de parâmetros que iremos passar

function alunos(...nomes) {
  console.log(nomes);
}

alunos("Ana", "Pedro", "Marta", "Carlos");

function sorteador(...numeros) {
  console.log(numeros);
  const numeroGerado = Math.floor(Math.random() * numeros.length);
  console.log("numero gerado foi: " + numeros[numeroGerado]);
}

sorteador(1, 4, 6, 50, 70, 32, 18, 23);
