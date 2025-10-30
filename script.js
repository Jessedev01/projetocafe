// --- 1. Selecionar Elementos do DOM ---
// Vamos "pegar" os elementos do HTML que precisamos manipular

const formComanda = document.getElementById('form-comanda');
const inputMesa = document.getElementById('input-mesa');
const inputPedido = document.getElementById('input-pedido');
const listaComandas = document.getElementById('lista-comandas');

// --- 2. "Banco de Dados" (usando localStorage) ---
// Função para ler os dados do localStorage.
// 'JSON.parse' converte o texto do localStorage de volta para um array.
const getComandasDB = () => {
    return JSON.parse(localStorage.getItem('comandasDB')) || [];
}

// Função para salvar os dados no localStorage.
// 'JSON.stringify' converte nosso array em texto (string).
const setComandasDB = (db) => {
    localStorage.setItem('comandasDB', JSON.stringify(db));
}

// --- 3. Funções CRUD ---

// (R) READ - Ler e Renderizar as comandas na tela
const renderizarComandas = () => {
    // Limpa a lista na tela antes de renderizar de novo
    listaComandas.innerHTML = ''; 
    
    const db = getComandasDB();

    // Loop para criar cada item da lista
    db.forEach((item, index) => {
        const li = document.createElement('li');
        li.classList.add('comanda-item');

        // Adiciona classe 'pronto' se o status for 'Pronto'
        if (item.status === 'Pronto') {
            li.classList.add('pronto');
        }

        li.innerHTML = `
            <div class="comanda-info">
                <strong>Mesa ${item.mesa}</strong>
                <p>${item.pedido}</p>
                <span>Status: ${item.status}</span>
            </div>
            <div class="comanda-botoes">
                <button class="btn-pronto" data-index="${index}">Pronto</button>
                
                <button class="btn-deletar" data-index="${index}">Deletar</button>
            </div>
        `;
        listaComandas.appendChild(li);
    });
}

// (C) CREATE - Adicionar nova comanda
const adicionarComanda = (event) => {
    event.preventDefault(); // Impede o formulário de recarregar a página

    const mesa = inputMesa.value;
    const pedido = inputPedido.value;

    if (!mesa || !pedido) {
        alert("Por favor, preencha a mesa e o pedido.");
        return;
    }

    const db = getComandasDB();
    
    const novaComanda = {
        mesa: mesa,
        pedido: pedido,
        status: 'Pendente' // Status inicial
    };

    db.push(novaComanda); // Adiciona o novo item no array
    setComandasDB(db); // Salva o array atualizado no localStorage

    renderizarComandas(); // Atualiza a tela

    // Limpa os campos do formulário
    inputMesa.value = '';
    inputPedido.value = '';
}

// (U) UPDATE / (D) DELETE
// Vamos usar uma função que "escuta" cliques na lista inteira
const cliqueNaLista = (event) => {
    const elemento = event.target; // Onde o usuário clicou
    const index = elemento.dataset.index; // O 'data-index' que colocamos no botão

    if (elemento.classList.contains('btn-deletar')) {
        // Ação de Deletar
        deletarComanda(index);
    } else if (elemento.classList.contains('btn-pronto')) {
        // Ação de Atualizar (Update)
        atualizarStatus(index);
    }
}

// (D) DELETE - Função para deletar
const deletarComanda = (index) => {
    const db = getComandasDB();
    db.splice(index, 1); // Remove o item do array pelo seu índice
    setComandasDB(db);
    renderizarComandas();
}

// (U) UPDATE - Função para atualizar o status
const atualizarStatus = (index) => {
    const db = getComandasDB();
    // Alterna o status: Se for 'Pendente', vira 'Pronto'. Se for 'Pronto', vira 'Pendente'.
    if (db[index].status === 'Pendente') {
        db[index].status = 'Pronto';
    } else {
        db[index].status = 'Pendente';
    }
    setComandasDB(db);
    renderizarComandas();
}


// --- 4. "Ouvintes" de Eventos (Event Listeners) ---

// Quando o formulário for enviado (submit), chama a função 'adicionarComanda'
formComanda.addEventListener('submit', adicionarComanda);

// Quando houver um clique na 'listaComandas', chama a função 'cliqueNaLista'
listaComandas.addEventListener('click', cliqueNaLista);

// Renderiza as comandas que já estão salvas assim que a página carrega
renderizarComandas();