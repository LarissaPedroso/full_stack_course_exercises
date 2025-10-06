//Funcoes anonimas

/*
() => {}
1 - () por onde a funcao recebe os argumentos
2 - => resposável por sinalizar que é uma arrow function(substitui a palavra function)
3 - {} corpo da funcao
*/

let subtrair = (valor1, valor2) => {
  let total = valor1 - valor2;
  console.log(total);
};

subtrair(10, 5);

let numeros = [1, 2, 3, 4, 5];

numeros.map((item) => {
  console.log(item);
});
