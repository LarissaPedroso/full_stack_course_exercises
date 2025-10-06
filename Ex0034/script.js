var res = document.getElementById("res");

function valores() {
  var peso = Number(document.getElementById("peso").value);
  var altura = Number(
    document.getElementById("altura").value.replace(",", ".")
  );
  calcular(peso, altura);
}

function calcular(p, a) {
  var imc = p / (a * a);
  res.innerHTML =
    "<br/> Seu IMC é: " +
    imc.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) +
    "<br/>";
  // outra forma de fazer var convertDots = String(imc.toFixed(2)).replace(".", ",");;
  imcr(imc); //1-como pegar o valor de outra funcao
}

function imcr(imc) {
  res.innerHTML += "Você está: ";
  if (imc < 17) {
    res.innerHTML += "muito abaixo do peso.";
  } else if (imc < 18.5) {
    res.innerHTML += "abaixo do peso.";
  } else if (imc < 25) {
    res.innerHTML += "com o peso normal.";
  } else if (imc < 30) {
    res.innerHTML += "acima do peso.";
  } else if (imc > 30) {
    res.innerHTML += "Obesidade.";
  }
}
