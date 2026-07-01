const carrinho = [];

function adicionar(){
    const inputProduto = document.querySelector("#produto");
    const inputQuantidade = document.querySelector("#quantidade");

    const produto = inputProduto.value;
    const quantidade = inputQuantidade.value;

    let nomeProduto;
    let valorTotal;

    if(quantidade === null || quantidade <= 0){
        alert('Informe a quantidade!');
        return;
    }

    if(produto === 'Fone de ouvido - R$100'){
        nomeProduto = 'fone de ouvido';
        valorUnitario = 100;
        valorTotal = valorUnitario * quantidade;
        console.log('Fone de ouvido ', valorTotal);
    }
    if(produto === 'Celular - R$1400'){
        nomeProduto = 'celular';
        valorUnitario = 1400;
        valorTotal = valorUnitario * quantidade;
        console.log('Celular ', valorTotal);
    }
     if(produto === 'Oculus VR - R$5000'){
        nomeProduto = 'Oculos VR';
        valorUnitario = 5000;
        valorTotal = valorUnitario * quantidade;
        console.log('Oculos VR ', valorTotal);
    }

    carrinho.push({
        nomeProduto: nomeProduto,
        valorUnitario: valorUnitario,
        quantidade: quantidade,
        valorTotal: valorTotal
    })

    exibirTela(quantidade, nomeProduto, valorTotal, inputQuantidade);

}


function limpar(){
    const listaProdutos = document.querySelector("#lista-produtos");
    const valorFinal = document.querySelector("#valor-total");
    
    listaProdutos.innerHTML = ` 
    <section class="carrinho__produtos__produto">
    Nenhum produto adicionado.
    </section>
    `;
    valorFinal.textContent = 'R$ 0,00'
    carrinho.length = 0;
    
    
}


function exibirTela(quantidade, nomeProduto, valorTotal, inputQuantidade){
    const listaProdutos = document.querySelector("#lista-produtos");
    const valorFinal = document.querySelector("#valor-total");

    listaProdutos.textContent = '';

    let valorTotalCarrinho = 0;

    for(let i = 0; i < carrinho.length; i++){
        valorTotalCarrinho += carrinho[i].valorTotal;

        listaProdutos.innerHTML += `
            <section class="carrinho__produtos__produto">
            <span class="texto-azul">${carrinho[i].quantidade}x</span> ${carrinho[i].nomeProduto} <span class="texto-azul">${carrinho[i].valorTotal.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'})}</span>
            </section>
        `
    }

    valorFinal.textContent = valorTotalCarrinho.toLocaleString('pt-br',{
        style: 'currency',
        currency: 'BRL'
    });

    inputQuantidade.value = '';
}