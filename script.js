const frm = document.querySelector("form");
const respNome = document.querySelector("span");
const repLista = document.querySelector("pre");

let clientes = JSON.parse(localStorage.getItem("clientes")) || []; // carrega do localStorage

// função para atualizar lista na tela e salvar no localStorage
function atualizarLista() {
    let lista = "";
    clientes.forEach((cliente, i) => {
        lista += `${i + 1} - ${cliente}\n`;
    });
    repLista.innerText = lista;

    // salva no localStorage
    localStorage.setItem("clientes", JSON.stringify(clientes));
}

atualizarLista(); // exibe lista ao carregar a página

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = frm.InClient.value;
    clientes.push(nome);
    atualizarLista();
    frm.InClient.value = ""; // limpa campo
    frm.InClient.focus();
});

frm.btUrgencia.addEventListener("click", () => {
    if (!frm.checkValidity()) {
        alert("Nome do cliente é obrigatório");
        frm.InClient.focus();
        return;
    }

    const nome = frm.InClient.value;
    clientes.unshift(nome);
    atualizarLista();
    frm.InClient.value = "";
    frm.InClient.focus();
});

frm.btAtender.addEventListener("click", () => {
    if (clientes.length === 0) {
        alert("Não há clientes na lista de espera");
        frm.InClient.focus();
        return;
    }

    const atender = clientes.shift(); // remove o primeiro
    respNome.innerText = atender; // mostra quem está sendo atendido
    atualizarLista();
});