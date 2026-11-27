// Classe que guarda as informações de cada produto
class Produto {
    constructor(nome, preco, estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    // Verifica se ainda existe estoque antes de realizar a compra
    comprar() {
        if (this.estoque > 0) {
            this.estoque--;
            return true;
        }

        return false;
    }
}

// Lista de produtos disponíveis na loja
const produtos = [
    new Produto('Vestido Feminino', 89.90, 10),
    new Produto('Conjunto Feminino', 119.90, 10),
    new Produto('Look Completo', 149.90, 10),
    new Produto('Blusa Feminina', 59.90, 10),
    new Produto('Calça Feminina', 99.90, 10),
    new Produto('Saia Feminina', 79.90, 10)
];

// Elementos da página que serão atualizados pelo JavaScript
const quantidadeElemento = document.getElementById('quantidade');
const mensagemElemento = document.getElementById('mensagem');
const botaoCarrinho = document.getElementById('botaoCarrinho');
const botoesComprar = document.querySelectorAll('.botao-comprar');

let quantidadeCarrinho = 0;

// Adiciona um produto ao carrinho quando há estoque disponível
function comprar(numeroProduto, botao) {
    const produto = produtos[numeroProduto];

    // Confere se o número recebido corresponde a um produto existente
    if (!produto) {
        mensagemElemento.textContent = 'Não foi possível encontrar esse produto.';
        return;
    }

    if (produto.comprar()) {
        quantidadeCarrinho++;
        quantidadeElemento.textContent = quantidadeCarrinho;
        mensagemElemento.textContent = `${produto.nome} foi adicionado ao carrinho!`;

        // Desativa o botão quando o estoque do produto chega a zero
        if (produto.estoque === 0) {
            botao.disabled = true;
            botao.textContent = 'Sem estoque';
        }
    } else {
        mensagemElemento.textContent = 'Esse produto está sem estoque!';
        botao.disabled = true;
        botao.textContent = 'Sem estoque';
    }
}

// Mostra a quantidade de produtos que já foram adicionados
function mostrarCarrinho() {
    const texto = quantidadeCarrinho === 1
        ? 'Você tem 1 produto no carrinho.'
        : `Você tem ${quantidadeCarrinho} produtos no carrinho.`;

    mensagemElemento.textContent = texto;
}

// Eventos dos botões de compra
botoesComprar.forEach((botao) => {
    botao.addEventListener('click', () => {
        const numeroProduto = Number(botao.dataset.produto);
        comprar(numeroProduto, botao);
    });
});

// Evento do botão do carrinho
botaoCarrinho.addEventListener('click', mostrarCarrinho);
