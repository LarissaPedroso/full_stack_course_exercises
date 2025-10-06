"use strict";
// Var
// Let -> tem escopo de bloco, se ao criado dentro de um boloco, ex if, ele nao pode ser
// redeclarado dentro do escopo

//exemplo var
// var carro = true;

// if (carro === true) {
//   var comprador = 1;
//   document.writeln(comprador);
// }

// comprador = 2;
// document.writeln(comprador);

//exemplo let

var notas = true;

if (notas === true) {
  let alunoNota = 10;
  document.writeln(alunoNota);
}

alunoNota = 2;
document.writeln(alunoNota);
