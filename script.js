const botaoCriar = document.getElementById("criarTarefaBtn");
const botaoListarTodos = document.getElementById("listarTodasTarefasBtn");
const botaoPegarTarefa = document.getElementById("listarTarefaBtn");
const botaoAtualizar = document.getElementById("atualizarTarefaBtn");
const botaoDeletaTarefa = document.getElementById("excluirTarefa");
const listaTarefas = document.getElementById("listaDasTarefas");
const inputNome = document.getElementById("nomeTarefa");
const inputDescricao = document.getElementById("descricaoTarefa");
const inputIndice = document.getElementById("inputIndice");
const tarefasDiv = document.getElementById("tarefas");

listaTarefas.style.display = 'none';

botaoListarTodos.addEventListener("click", mostrarTarefas);
botaoCriar.addEventListener("click", () => {
    const nome = document.getElementById("nomeTarefa").value;
    const descricao = document.getElementById("descricaoTarefa").value;
    adicionarTarefa(nome, descricao);
});
botaoPegarTarefa.addEventListener("click", () => {
    pegarTarefa(inputIndice.value);
})
botaoAtualizar.addEventListener("click", () => {
    atualizarTarefa(inputIndice.value, inputNome.value, inputDescricao.value);
})

botaoDeletaTarefa.addEventListener("click", () => {
    deletarTarefa(inputIndice.value);
})

async function mostrarTarefas(){
    listaTarefas.classList.remove("sucesso");
    listaTarefas.classList.remove("falha");

    listaTarefas.innerHTML = "";
    const result = await fetch("http://localhost:8080/tarefas")
    .then((res) => res.json())
    .then((dados) => {
        return dados;
    })

    listaTarefas.style.display = 'block';
    for(let x = 0; x < result.length; x++){
        const div = document.createElement("div");
        div.innerHTML = `
            ID da Tarefa: ${result[x].id}<br>
            Nome da Tarefa: ${result[x].nome}<br>
            Descrição: ${result[x].descricao}
        `;
        listaTarefas.appendChild(div);
    }
}

async function adicionarTarefa(nomeTarefa, descricaoTarefa){
    listaTarefas.classList.remove("sucesso");
    listaTarefas.classList.remove("falha");

    if (!nomeTarefa.trim() || !descricaoTarefa.trim()){
        alert("Preencha ambos os campos: Nome da Tarefa e Descrição!");
        return;
    }

    try{
        const result = await fetch("http://localhost:8080/tarefas", {
            method: "POST",
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({
                nome: nomeTarefa,
                descricao: descricaoTarefa
            })
        })

        listaTarefas.style.display = 'block';
        const div = document.createElement("div");
        div.innerHTML = `
            Tarefa criada com Sucesso !
        `;
        listaTarefas.appendChild(div);
        listaTarefas.classList.toggle("sucesso");

        inputNome.value = "";
        inputDescricao.value = "";
    }catch(erro){
        throw new Error("Deu erro na criação da tarefa.")
    }
}

async function pegarTarefa(indice){
    listaTarefas.classList.remove("sucesso");
    listaTarefas.classList.remove("falha");

    listaTarefas.innerHTML = "";

    if (!indice){
        alert("Tem que digitar o indice.");
        return;
    }

    try{
        const result = await fetch(`http://localhost:8080/tarefas/${indice}`)
        .then((res) => res.json())
        .then((dado) => {
            return dado;
        })

        listaTarefas.style.display = 'block';
        const div = document.createElement("div");
        div.innerHTML = `
            ID da Tarefa: ${result.id} <br>
            Nome da Tarefa: ${result.nome} <br>
            Descrição: ${result.descricao}
        `;
        listaTarefas.appendChild(div);
    }catch(erro){
        tarefasDiv.style.display = 'none';
        throw new Error("Erro ao tentar pegar um registro.");
    }
}

async function atualizarTarefa(indice, nomeTarefa, descricaoTarefa){
    listaTarefas.classList.remove("sucesso");
    listaTarefas.classList.remove("falha");
    listaTarefas.innerHTML = "";

    if(!nomeTarefa.trim() || !descricaoTarefa.trim() || !indice){
        alert("Preencha todos os campos a seguir: Nome da tarefa, descrição e ID.");
        return;
    }else if(indice < 0){
        alert("O indice não pode ser menor que 0.");
        return;
    }

    try{
        const result = await fetch(`http://localhost:8080/tarefas/${indice}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome: nomeTarefa,
                descricao: descricaoTarefa
            })
        })

        listaTarefas.style.display = 'block';
        const div = document.createElement("div");
        div.innerHTML = `
            Tarefa Atualizada com Sucesso !
        `;
        listaTarefas.appendChild(div);
        listaTarefas.classList.add("sucesso");

        inputNome.value = "";
        inputDescricao.value = "";
        inputIndice.value = "";

    }catch(erro){
        throw new Error("Erro ao atualizar a Tarefa.")
    }
}

async function deletarTarefa(indice){
    listaTarefas.classList.remove("sucesso");
    listaTarefas.classList.remove("falha");
    listaTarefas.innerHTML = "";

    if(!indice){
        alert("Deve fornecer o indice da tarefa a ser Deletada.");
        return;
    }

    try{
        const result = await fetch(`http://localhost:8080/tarefas/${indice}`, {
            method: "DELETE"
        });

        listaTarefas.style.display = 'block';
        if (!result.ok){
            const div = document.createElement("div");
            div.textContent = "Erro ao deletar Tarefa!!";
            listaTarefas.appendChild(div);
            listaTarefas.classList.add("falha");

        }else{
            const div = document.createElement("div");
            div.textContent = "Tarefa deletada com sucesso!";
            listaTarefas.appendChild(div);
            listaTarefas.classList.add("sucesso");
        }
        inputIndice.value = "";
    }catch(error){
        alert("ERRO: Erro ao tentar excluir.");
        throw new Error("Erro ao tentar excluir Tarefa.");
    }
}