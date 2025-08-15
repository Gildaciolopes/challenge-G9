// Array para armazenar os nomes dos amigos
let amigos = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
  let input = document.getElementById("amigo");
  let nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  // Verificar se o nome já existe na lista (ignora maiúsculas/minúsculas)
  if (amigos.some((amigo) => amigo.toLowerCase() === nome.toLowerCase())) {
    alert("Esse nome já foi adicionado!");
    return;
  }

  amigos.push(nome);
  input.value = "";
  atualizarLista();
}

// Função para atualizar a lista de amigos no HTML
function atualizarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let item = document.createElement("li");
    item.textContent = amigos[i];

    // Adiciona evento para remover amigo ao clicar
    item.addEventListener("click", () => {
      if (confirm(`Deseja remover "${amigos[i]}" da lista?`)) {
        amigos.splice(i, 1);
        atualizarLista();
      }
    });

    lista.appendChild(item);
  }
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("A lista está vazia! Adicione amigos primeiro.");
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let amigoSorteado = amigos[indiceAleatorio];

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 O amigo secreto é: <strong>${amigoSorteado}</strong></li>`;
}
