// Part1:
// A lista produtos deve conter os seguintes produtos: Computador, Telefone, Mouse, Teclado
// Exiba essa lista no console quando abrir o index.html.
let lista = ["Computador", "Telefone", "Mouse", "Teclado"];
console.log(`Itens: ${lista}`);

//Part2: Mostre no console quantos produtos tem nessa lista.
let qtdLista = lista.length;
console.log(`Quantiadade: ${qtdLista}`);

//Part3: Retire o produto Mouse da lista e retorne no console a lista com os produtos restantes.
let removeMouse = lista.splice(2, 1); //primeiro índice que irá remover, segundo quantidade
console.log(`Itens: ${lista}`);

// Part4:
// Faça uma busca na sua lista por algum produto, por exemplo procure por Computador
// caso exista esse produto na sua lista exiba um console falando que este
// produto existe e mostre tambem o nome deste produto caso não exista mostre uma mensagem avisão que o produto não foi encontrado.
let busca = lista.find((item) => item === "Computador");

if (busca) {
  console.log(`Item encontrado: ${busca}`);
} else {
  console.log(`Item não encontrado`);
}

// Part5:
// Remova o segundo item da sua lista.
console.log(`Itens: ${lista}`);
let removerSegundo = lista.splice(1, 1);
console.log(`Itens: ${lista}`);
