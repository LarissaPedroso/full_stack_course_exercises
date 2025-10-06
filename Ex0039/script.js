// Spread Operator
//podemos utilizar para arrays e objetos

//ARRAY
let primeiraParte = [1, 2, 3];
let segundaParte = [...primeiraParte, 4, 5, 6];
let numeros = [...primeiraParte, ...segundaParte];

console.log(numeros);

//OBJETO

let pessoa = {
  nome: "Ana",
  idade: 24,
};

let novaPessoa = {
  ...pessoa,
  status: "ativo",
  cargo: "RH",
};

console.log(novaPessoa);

//outro exemplo com objetos usando function também

function novoFuncionario(info) {
  let dados = {
    ...info,
    status: "ativo",
    data: "20/10/2024",
  };
  console.log(dados);
}

novoFuncionario({ nome: "José", sobrenome: "Silva" });
