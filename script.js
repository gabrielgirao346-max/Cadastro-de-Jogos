
let form = document.getElementById("Formulario");
let idInput = document.getElementById("id-jogo");
let nomeInput = document.getElementById("nome");
let generoInput = document.getElementById("genero");
let plataformaInput = document.getElementById("plataforma");
let tabelaJogos = document.getElementById("tabela-jogos");
let btnSalvar = document.getElementById("btn-salvar");
let btnCancelar = document.getElementById("btn-cancelar");

let listaDeJogos = JSON.parse(localStorage.getItem("jogos_storage")) || [];

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const id = idInput.value;
    const nome = nomeInput.value.trim();
    const genero = generoInput.value.trim();
    const plataforma = plataformaInput.value.trim();

    if (id) {
        listaDeJogos = listaDeJogos.map(jogo => {
            if (jogo.id === id) {
                return { id, nome, genero, plataforma };
            }
            return jogo;
        });
    } else {
        const novoJogo = {
            id: Date.now().toString(),
            nome: nome,
            genero: genero,
            plataforma: plataforma
        };
        listaDeJogos.push(novoJogo);
    }

    salvarNoLocalStorage();
    listar();
    limparFormulario();
});

function salvarNoLocalStorage() {
    localStorage.setItem("jogos_storage", JSON.stringify(listaDeJogos));
}

function listar() {
    tabelaJogos.innerHTML = ""; 

    if (listaDeJogos.length === 0) {
        tabelaJogos.innerHTML = `<tr><td colspan="4" style="text-align:center;">Nenhum jogo cadastrado.</td></tr>`;
        return;
    }

    listaDeJogos.forEach((jogo) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${jogo.nome}</td>
            <td>${jogo.genero}</td>
            <td>${jogo.plataforma}</td>
            <td>
                <button type="button" onclick="prepararEdicao('${jogo.id}')">Editar</button>
                <button type="button" onclick="excluir('${jogo.id}')" style="background-color: #ff4d4d; color: white; border: none; padding: 2px 5px; cursor:pointer;">Excluir</button>
            </td>
        `;
        tabelaJogos.appendChild(linha);
    });
}

function prepararEdicao(id) {
    const jogo = listaDeJogos.find(j => j.id === id);

    if (jogo) {
        idInput.value = jogo.id;
        nomeInput.value = jogo.nome;
        generoInput.value = jogo.genero;
        plataformaInput.value = jogo.plataforma;

        btnSalvar.textContent = "Salvar Alterações";
        btnCancelar.style.display = "inline-block";
    }
}

function excluir(id) {
    if (confirm("Tem certeza que deseja excluir este jogo?")) {
        listaDeJogos = listaDeJogos.filter(jogo => jogo.id !== id);
        salvarNoLocalStorage();
        listar();
        
        if (idInput.value === id) {
            limparFormulario();
        }
    }
}

function limparFormulario() {
    form.reset();
    idInput.value = "";
    btnSalvar.textContent = "Cadastrar Jogo";
    btnCancelar.style.display = "none";
}

function limparTodoLocalStorage() {
    if (confirm("Deseja apagar TODOS os jogos salvos?")) {
        localStorage.removeItem("jogos_storage");
        listaDeJogos = [];
        listar();
        limparFormulario();
    }
}

listar();