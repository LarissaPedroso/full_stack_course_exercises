// Find => usado para encontrar algo, ao encontrar retorna o primeiro que achar

let listagem = ["Carla", 4, 2, 1, "Carla", 5, "Pedro"];

let busca = listagem.find((item) => {
  return item === "Carla";
});

console.log(busca);

console.log("==============");
// Filter =>

let nomes = [
  "Sophie",
  "Hailey",
  "Catarina",
  "Georgia",
  "Alice",
  "Grace",
  "Ada",
  "Sophie",
];

let resultado = nomes.filter((item) => {
  return item.length >= 6;
  //return item === "Sophie"
});

console.log(resultado);
