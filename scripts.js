
    document.addEventListener("DOMContentLoaded", () => {
    const clientes = document.getElementById("listaClientes");
    // tenta encontrar o botão por id 'add', por id 'cadastrar' ou por type submit (fallback)
    let botaoAdicionar = document.getElementById("add");
    if (!botaoAdicionar) botaoAdicionar = document.getElementById("cadastrar") || document.querySelector('button[type="submit"]');

    function criarItemCliente(cliente) {
        const item = document.createElement("li");
        item.innerHTML = `${cliente.nome} - ${cliente.email} <button type="button">Excluir</button>`;
        const botaoExcluir = item.querySelector("button");
        botaoExcluir.addEventListener("click", () => {
            fetch(`https://crudcrud.com/api/f86e64bfe1bd40f8ac6844e1d39390e8/clientes/${cliente._id}`, {
                method: "DELETE"
            })
                .then(resposta => {
                    if (!resposta.ok) {
                        throw new Error(`HTTP error! status: ${resposta.status}`);
                    }
                    item.remove();
                    alert("Cliente removido com sucesso!");
                })
                .catch(erro => {
                    console.error("Erro ao deletar cliente:", erro);
                    alert("Erro ao remover cliente.");
                });
        });
        return item;
    }

    if (!clientes || !botaoAdicionar) {
        console.error("Elemento listaClientes ou botão add não encontrado.");
        return;
    }

    // Faz uma requisição GET para a API externa pra obter todos os clientes
    fetch("https://crudcrud.com/api/f86e64bfe1bd40f8ac6844e1d39390e8/clientes")
        .then(resposta => resposta.json()) // Converte o corpo da resposta em JSON
        .then(listaClientes => {
            listaClientes.forEach(cliente => {
                const item = criarItemCliente(cliente);
                clientes.appendChild(item);
            });
        })
        .catch(erro => {
            console.error("Erro ao carregar clientes:", erro);
        });

    botaoAdicionar.addEventListener("click", (e) => {
        e.preventDefault();
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!nome || !email) {
            alert("Por favor, preencha o nome e email!");
            return;
        }

        // Verifica se já existe cliente com mesmo email (nome duplicado é permitido)
        const clienteExistente = Array.from(clientes.querySelectorAll("li")).some(li => {
            return li.textContent.includes(email);
        });

        if (clienteExistente) {
            alert("Cliente com este email já existe!");
            return;
        }

        fetch("https://crudcrud.com/api/f86e64bfe1bd40f8ac6844e1d39390e8/clientes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nome: nome, email: email })
        })
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error(`HTTP error! status: ${resposta.status}`);
                }
                return resposta.json();
            })
            .then(cliente => {
                const item = criarItemCliente(cliente);
                clientes.appendChild(item);
                document.getElementById("nome").value = "";
                document.getElementById("email").value = "";
                alert("Cliente cadastrado com sucesso!");
            })
            .catch(erro => {
                console.error("Erro detalhado:", erro);
                alert("Erro ao cadastrar cliente. Verifique sua conexão de internet e tente novamente.");
            });
    });
});