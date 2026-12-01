
/* =================================
   REM VENDAS - SCRIPT PRINCIPAL
================================= */

/* PRODUTOS */

const produtos = [
    {
        id: 1,
        nome: "Guia de Blox Fruits",
        imagem: "blox-fruits.png",
        descricao: "Dicas e conteúdos para jogadores.",
        preco: 9.90
    },
    {
        id: 2,
        nome: "Guia de Brainrots",
        imagem: "brainrots.png",
        descricao: "Conteúdo digital e dicas do jogo.",
        preco: 9.90
    },
    {
        id: 3,
        nome: "Guia de Meme Sea",
        imagem: "meme-sea.png",
        descricao: "Dicas para explorar o jogo.",
        preco: 9.90
    }
];

/* CARRINHO */

let carrinho = [];

/* FORMATAR PREÇOS */

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

/* CARREGAR PRODUTOS */

function carregarProdutos() {
    const lista = document.getElementById("listaProdutos");

    if (!lista) return;

    lista.innerHTML = "";

    produtos.forEach(produto => {
        const card = document.createElement("article");

        card.className = "product-card";

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const titulo = document.createElement("h3");
        titulo.textContent = produto.nome;

        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao;

        const preco = document.createElement("strong");
        preco.className = "price";
        preco.textContent = formatarPreco(produto.preco);

        const botao = document.createElement("button");
        botao.textContent = "Ver produto";

        botao.onclick = function() {
            abrirDetalhes(produto.id);
        };

        card.appendChild(imagem);
        card.appendChild(titulo);
        card.appendChild(descricao);
        card.appendChild(preco);
        card.appendChild(botao);

        lista.appendChild(card);
    });
}

/* ADICIONAR AO CARRINHO */

function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    carrinho.push(produto);

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

/* ATUALIZAR CARRINHO */

function atualizarCarrinho() {
    const quantidade = document.getElementById("quantidade");
    const itens = document.getElementById("itensCarrinho");
    const totalElemento = document.getElementById("total");

    if (quantidade) {
        quantidade.textContent = carrinho.length;
    }

    if (itens) {
        itens.innerHTML = "";

        carrinho.forEach((produto, indice) => {
            const item = document.createElement("div");
            item.className = "cart-item";

            const nome = document.createElement("span");

            nome.textContent =
                produto.nome + " - " +
                formatarPreco(produto.preco);

            const botao = document.createElement("button");
            botao.textContent = "Remover";

            botao.onclick = function() {
                removerCarrinho(indice);
            };

            item.appendChild(nome);
            item.appendChild(botao);

            itens.appendChild(item);
        });
    }

    const total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    if (totalElemento) {
        totalElemento.textContent = formatarPreco(total);
    }
}

/* REMOVER DO CARRINHO */

function removerCarrinho(indice) {
    carrinho.splice(indice, 1);
    atualizarCarrinho();
}

/* ABRIR CARRINHO */

function abrirCarrinho() {
    const modal = document.getElementById("modalCarrinho");

    if (modal) {
        modal.style.display = "flex";
    }
}

/* FECHAR CARRINHO */

function fecharCarrinho() {
    const modal = document.getElementById("modalCarrinho");

    if (modal) {
        modal.style.display = "none";
    }
}

/* FINALIZAR PEDIDO */

 function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const resumo = document.getElementById("resumoPedido");
    const totalPedido = document.getElementById("totalPedido");
    const confirmacao = document.getElementById("pedidoConfirmado");
    const modal = document.getElementById("modalCarrinho");

    resumo.innerHTML = "";

    carrinho.forEach(produto => {
        const item = document.createElement("p");

        item.textContent =
            produto.nome + " - " + formatarPreco(produto.preco);

        resumo.appendChild(item);
    });

    const total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    totalPedido.textContent = "Total: " + formatarPreco(total);

    modal.style.display = "none";

    document.getElementById("produtos").style.display = "none";
    document.getElementById("sobre").style.display = "none";

    confirmacao.style.display = "block";

    confirmacao.scrollIntoView({
        behavior: "smooth"
    });
}

function voltarLoja() {
    document.getElementById("pedidoConfirmado").style.display = "none";
    document.getElementById("produtos").style.display = "block";
    document.getElementById("sobre").style.display = "block";

    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    });
}
/* DETALHES DO PRODUTO */

function abrirDetalhes(id) {
    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    const lista = document.getElementById("listaProdutos");
    const detalhes = document.getElementById("detalhesProduto");
    const conteudo = document.getElementById("conteudoDetalhes");

    if (!lista || !detalhes || !conteudo) return;

    lista.style.display = "none";
    detalhes.style.display = "block";

    conteudo.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">

        <h2>${produto.nome}</h2>

        <p>${produto.descricao}</p>

        <h3>${formatarPreco(produto.preco)}</h3>

        <button onclick="adicionarCarrinho(${produto.id})">
            Adicionar ao carrinho
        </button>
    `;

    detalhes.scrollIntoView({
        behavior: "smooth"
    });
}

/* VOLTAR AOS PRODUTOS */

function voltarProdutos() {
    const lista = document.getElementById("listaProdutos");
    const detalhes = document.getElementById("detalhesProduto");

    if (!lista || !detalhes) return;

    detalhes.style.display = "none";
    lista.style.display = "grid";

    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    });
}

/* INICIAR LOJA */

carregarProdutos();
atualizarCarrinho();
