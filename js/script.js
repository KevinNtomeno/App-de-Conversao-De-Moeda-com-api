const { createElement } = require("react");

function trocarOptConversor(){
    const conversor = document.querySelector(".layoutConversão");
    const cotacoes = document.querySelector(".contacoesMoedas");

    cotacoes.style.display = "none";
    conversor.style.display = "flex";

    
}
function trocarOptCotacoes(){
    const conversor = document.querySelector(".layoutConversão");
    const cotacoes = document.querySelector(".contacoesMoedas");

    cotacoes.style.display = "flex";
    conversor.style.display = "none";
    
}


function converterValor(){
    let moeda1 = document.querySelector("#imoeda1").value;
    let moeda2 = document.querySelector("#imoeda2").value;

    const url = `https://economia.awesomeapi.com.br/json/last/${moeda1}-${moeda2}`;

    console.log(url)

    
    fetch(url)
    .then(resposta => resposta.json())
    .then(data => {
        const chave = `${moeda1}${moeda2}`
        let nome = data[chave].name
        let valor = data[chave].high

        
        let dinheiro = document.querySelector("#idinheiro").value;

        const valorFinal = document.querySelector("#iresultado");

        let calculo = Number(dinheiro) * Number(valor)

        console.log(calculo)
        
        valorFinal.value = calculo;


    })




  //  console.log("Voce escolheu como moeda principal " + moeda1);
    //console.log("Voce escolheu como moeda secundaria " + moeda2);
    


}
