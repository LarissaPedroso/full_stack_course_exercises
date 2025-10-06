function valores() {
  var name = document.getElementById("name").value;
  var nota1 = Number(document.getElementById("nota1").value);
  var nota2 = Number(document.getElementById("nota2").value);

  nota(name, nota1, nota2);
}

function nota(n, n1, n2) {
  var res = document.getElementById("res");
  var media = (n1 + n2) / 2;
  res.innerHTML += `Olá, ${n}. Sua média é ${media}.<br/>`;
  aproved(media);
}

function aproved(m) {
  if (m > 5) {
    res.innerHTML += "Parabéns você foi aprovado!";
  } else {
    res.innerHTML += "Sinto muito você foi reprovado!";
  }
}
