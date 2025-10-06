// Crie uma string que contenha o dia de hoje
var date = "30/09/2025";
console.log(date);

//  Separe essa data em variaveis dia onde contenha apenas o dia,
// mes onde contenha apenas o mes, e ano onde contenha apenas o ano.

var day = date.slice(0, 2);
console.log(day);

var month = date.slice(3, 5);
console.log(month);

var year = date.slice(6, 10);
console.log(year);

//outra forma
let hoje = "17/07/2025";
const [dia, mes, ano] = hoje.split("/");

console.log("Dia: " + dia);
console.log("Mes: " + mes);
console.log("Ano: " + ano);
