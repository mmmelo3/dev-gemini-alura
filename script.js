let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("input[type='text']");
let dados = [];

async function iniciarBusca() {
    // Carrega os dados apenas na primeira vez que a função é chamada
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
            return; //Interrompe a execução se houver erro
        }
    }

    let termoBusca = inputBusca.value.toLowerCase();

    let resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    // Limpa o container antes de adicionar os novos cards
    cardContainer.innerHTML = "";
    for (let dado of dados)
    {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = 
        `
        <h2>${dado.nome}</h2>
        <p>Ano de criação: ${dado.ano}</p>
        <p>${dado.descrição}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}