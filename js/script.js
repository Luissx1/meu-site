let carrinho = [];

function adicionar(nome, preco){

    let item = carrinho.find(
        produto => produto.nome === nome
    );

    if(item){
        item.qtd++;
    }else{
        carrinho.push({
            nome: nome,
            preco: preco,
            qtd: 1
        });
    }

    atualizarCarrinho();
}

function remover(nome){

    carrinho = carrinho.filter(
        produto => produto.nome !== nome
    );

    atualizarCarrinho();
}

function atualizarCarrinho(){

    const lista =
    document.getElementById("listaCarrinho");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(item => {

        total += item.preco * item.qtd;

        lista.innerHTML += `
            <div class="item">
                <strong>${item.nome}</strong><br>
                Quantidade: ${item.qtd}<br>
                R$ ${(item.preco * item.qtd).toFixed(2)}
                <br>
                <button onclick="remover('${item.nome}')">
                    Remover
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        total.toFixed(2);
}

function finalizarPedido(){

    if(carrinho.length === 0){
        alert("Carrinho vazio!");
        return;
    }

    alert(
        "Pedido realizado com sucesso!\nTotal: R$ " +
        document.getElementById("total").innerText
    );

    carrinho = [];

    atualizarCarrinho();
}