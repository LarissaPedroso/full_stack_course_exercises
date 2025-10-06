// URL: https://sujeitoprogramador.com/rn-api/?api=posts

let listElement = document.querySelector("#app");

let posts = [];

function nutriApp() {
  //fetch = funcao no js usada para fazer requisicoes http (tipo ir até a URL e buscar os dados).
  //O fetch retorna uma Promise (uma promessa de que a resposta vai chegar)
  /*
    O .then() é chamado quando a Promise é resolvida (ou seja, quando a resposta chega do servidor).
    response é o objeto da resposta HTTP (com cabeçalhos, status, corpo, etc).
    .json() é um método que transforma o corpo da resposta em um objeto JavaScript (porque a API devolve texto no formato JSON).
    Isso também retorna uma Promise (porque a conversão pode demorar).
 */
  /*
    Segundo then só roda depois que o JSON foi convertido.
    json agora é o objeto/dados recebidos da API.
    Aqui o código está jogando os dados na variável posts
*/
  fetch("https://sujeitoprogramador.com/rn-api/?api=posts")
    .then((response) => response.json())
    .then((json) => {
      posts = json;
      posts.map((item) => {
        let liElement = document.createElement("li");
        let titleElement = document.createElement("strong");
        let imgElement = document.createElement("img");
        let descriptionElement = document.createElement("a");

        let titleText = document.createTextNode(item.titulo);
        titleElement.appendChild(titleText); // incluir o title como um texto em negrito
        liElement.append(titleElement); //incluimos o title em uma linha da lista

        imgElement.src = item.capa;
        liElement.appendChild(imgElement);

        let descriptionText = document.createTextNode(item.subtitulo);
        descriptionElement.appendChild(descriptionText);
        liElement.appendChild(descriptionElement);

        listElement.appendChild(liElement);
      });
    })
    .catch(() => {
      //como o fetch é uma promise e promise nao é uma certeza, devemos ter o catch caso ocorre algum erro
      console.log("deu erro");
    });
}

nutriApp();
