//============OBJETO============

//pessoa → variável (identificador).
//O que está entre { ... } → objeto (estrutura de dados).
// nome -> chave
// "Larissa"-> valor
console.log("============OBJETO============");
let pessoa = {
  nome: "Larissa",
  sobrenome: "Pedroso",
  cargo: "Professora de Inglês",
  idade: "25 anos",
};

//forma de printar os valores das chaves do objeto sem a desconstrução
console.log("Normal:" + pessoa.nome);
console.log("Normal:" + pessoa.sobrenome);

let nome = "Gustavo";
//desconstruindo o objeto
//nome:nomePessoa (renomear a chave quando acontecer de ter uma variável com o mesmo nome)
const { nome: nomePessoa, sobrenome, idade, cargo } = pessoa;

//forma de printar/acessar os valores das chaves do objeto COM a desconstrucao
console.log("Desconstruido:" + nomePessoa);
console.log("Desconstruido:" + sobrenome);

//============ARRAYS============
console.log("============ARRAYS============");
let nomesFem = ["Sophie", "Hailey", "Catarina", "Georgea"];

//printar sem a desconstrução
console.log("Normal:" + nomesFem[0]);

//FORMA 1: desconstruindo o array

let { 0: firstName, 1: secondName, 3: FourthName } = nomesFem;
//printar com a desconstrução
console.log("Desconstruido:" + firstName);

//FORMA 2: desconstruindo o array
let nomesMas = ["Harry", "Oliver", "Thomás", "Noah"];

//printar sem a desconstrução
console.log("Normal:" + nomesMas[0]);

//FORMA 2: desconstruindo o array
let [first, third] = nomesMas;

//printar com a desconstrução
console.log("Desconstruido:" + first);
