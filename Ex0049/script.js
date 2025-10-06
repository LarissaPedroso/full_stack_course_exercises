console.log("========Desafio 1========");
/*
​1) Verificador de Número Negativo, Positivo ou Zero: 
Escreva uma função que recebe um número como parâmetro e verifica se é negativo, 
positivo ou igual a zero. A função deve retornar uma string indicando o resultado.
*/

function number(n) {
  if (n === 0) {
    console.log("Número igual a zero");
  } else if (n < 0) {
    console.log("Número negativo");
  } else {
    console.log("Número positivo");
  }
}
number(100);

console.log("========Desafio 2========");
/*
2) Desafio da Verificação de Elemento em um Array: Crie uma função 
que deve esperar receber 2 parâmetros, primeiro deve ser um array de números
e o segundo parâmetro é um numero que deseja conferir se esse numero existe 
dentro do array e com isso você deve mostrar o resultado se esse numero que 
colocou existe dentro do seu array de números. 
*/
// let busca = listagem.find((item) => {
//   return item === "Carla";
// });

function des(arr, n) {
  const encontrar = arr.find((number) => number === n);

  if (encontrar !== undefined) {
    console.log("O número foi encontrado no array");
  } else {
    console.log("Não foi encontrado o número");
  }
}
let numbers = [1, 4, 6, 70];
des(numbers, 70);

//outra forma de fazer usando includes
function numeroPresente(arr, n) {
  if (arr.includes(n)) {
    console.log("O número foi encontrado no array");
  } else {
    console.log("Não foi encontrado o número");
  }
}
let num = [30, 45, 67];
numeroPresente(num, 20);

console.log("========Desafio 3========");

//3) Com base no array abaixo o desafio como você pode percorrer e
// encontrar o produto com Preço Igual a R$20 e o resultado deve
// mostrar apenas o produto que tem o preço igual a R$20:

const products = [
  {
    name: "Maça",
    price: 2.5,
  },
  {
    name: "Coca cola",
    price: 8,
  },
  {
    name: "Guaraná",
    price: 5,
  },
  {
    name: "Chocolate",
    price: 20,
  },
];

let p = products.find((preco) => preco.price === 20);
if (p !== undefined) {
  console.log(`${p.price} encontrado`);
} else {
  console.log(`nao encontrado`);
}

let p2 = products.filter((preco2) => preco2.price < 8);
p2.forEach((preco2) => {
  console.log(preco2.name);
});
