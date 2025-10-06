var data = new Date();
var dataNova = new Date("June 3, 2000");

document.writeln(data + "<br/>");
document.writeln("Date: " + data.getDate() + "<br/>");
document.writeln("Day: " + data.getDay() + "<br/>"); //dia da semana
document.writeln("Full Year: " + data.getFullYear() + "<br/>");
document.writeln("Hours: " + data.getHours() + "<br/>");
document.writeln("Minutes: " + data.getMinutes() + "<br/>");
document.writeln("Seconds: " + data.getSeconds() + "<br/>");
document.writeln("Miliseconds: " + data.getMilliseconds() + "<br/>");

document.writeln(dataNova + "<br/>");
document.writeln("Miliseconds of dataNova: " + Date.parse(dataNova) + "<br/>");
document.writeln("dataNova : " + new Date(96000120) + "<br/>");

document.writeln(
  dataNova.getDate() +
    "/" +
    (dataNova.getMonth() + 1) +
    "/" +
    dataNova.getFullYear() +
    "<br/>"
); //colocar mais 1 no month, pois o mesmo de janeiro começa como 0

document.writeln(dataNova.setHours(dataNova.getHours() + 10) + "<br/>"); //somar horas
document.writeln(dataNova + "<br/>");
document.writeln(dataNova.setDate(dataNova.getDate() + 5) + "<br/>"); //somar dias
document.writeln(dataNova + "<br/>");

//pegar o dia da semana pelo nome
var dias = [
  "Domingo",
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sabádo",
];

document.writeln(dias[data.getDay()]);
