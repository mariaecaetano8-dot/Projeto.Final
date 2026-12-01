
let carrinho = [];
let total = 0;

function adicionar(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();
}

function atualizarCarrinho() {

    let lista = document.getElementById("lista-carrinho");

    lista.innerHTML = "";

    total = 0;

    for (let i = 0; i < carrinho.length; i++) {

        let produto = carrinho[i];

        total = total + produto.preco;

        lista.innerHTML += `
            <li>
                ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                <button onclick="remover(${i})">Remover</button>
            </li>
        `;
    }

    document.getElementById("total").innerHTML = total.toFixed(2);
}

function remover(posicao) {

    carrinho.splice(posicao, 1);

    atualizarCarrinho();
}
