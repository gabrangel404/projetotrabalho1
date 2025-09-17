class produto {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;        
    }
}

const produtos = [];

const form = document.getElementById("formulario")

form.addEventListener("submit", (evento) => {
    evento.preventDefault()
    let nome = document.getElementById("nomeproduto").value;
    let preco = document.getElementById("preco").value;
    let quantidade =  document.getElementById("quantidade").value;

    if (!nome || !preco || !quantidade) {
        alert("Preencha todos os campos!");
        return;
    }

    let novoProduto = new produto(nome, preco, quantidade);

    produtos.push(novoProduto);
    renderizarLista();
});

function renderizarLista() {
    
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    produtos.forEach((produtoAtual, i) => {
        let item = document.createElement("li");
        let remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.className = "removerbotao";

        remover.addEventListener("click", () => {
            produtos.splice(i, 1);
            renderizarLista();
        });
        
        item.textContent = `${produtoAtual.nome} - R$${produtoAtual.preco} - ${produtoAtual.quantidade} unidades  `;
        item.appendChild(remover)
        lista.appendChild(item)


    });
}