function pedir() {
  var valor = prompt("Escolha um valor de 1 a 4");

  //Podemos usar o switch com palavras também, exemplo: case 'Matheus'
  switch (Number(valor)) {
    case 1:
      alert("Você escolheu: 1 - Suco");
      break;
    case 2:
      alert("Você escolheu: 2 - Água");
      break;
    case 3:
      alert("Você escolheu: 3 - Regrigerante");
      break;
    case 4:
      alert("Você escolheu: 4 - Energético");
      break;
    default:
      alert("Escolha entre 1 a 4");
      break;
  }
}
