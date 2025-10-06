//Operacoes em um Array: Callback

//Map = percorrer todo um array

let lista = ["André", "Clara", "José", "Paula"];

lista.map((item, index) => {
  console.log(`Passando ${item}, essa é a posicao ${index}`);
});

//Reduce = ele acumula resultados enquanto percorre o array. “reduz” todos os elementos do array a um único valor

let numeros = [4, 6, 7, 1];

let total = numeros.reduce((acumulador, numero, indice, original) => {
  console.log(`${acumulador} - total até o momento`);
  console.log(`${numero} - valor atual`);
  console.log(`${indice} - índice atual`);
  console.log(`${original} - array original`);
  console.log("===========================");

  return (acumulador += numero);
});

console.log(`Total do reduce = ${total}`);
