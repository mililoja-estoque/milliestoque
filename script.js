const SENHA_ADMIN = "Bilola";

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let isAdmin = JSON.parse(localStorage.getItem("admin")) || false;

// ELEMENTOS
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const quantidade = document.getElementById("quantidade");
const foto = document.getElementById("foto");
const btnCadastrar = document.getElementById("cadastrar");
const lista = document.getElementById("produtos");
const busca = document.getElementById("busca");
const areaAdmin = document.getElementById("areaAdmin");

const btnAdmin = document.getElementById("btnAdmin");
const statusAdmin = document.getElementById("statusAdmin");

// LOGIN ADMIN
btnAdmin.onclick = () => {
  if (isAdmin) {
    isAdmin = false;
    localStorage.setItem("admin", false);
  } else {
    const senha = prompt("Digite a senha do administrador:");
    if (senha === SENHA_ADMIN) {
      isAdmin = true;
      localStorage.setItem("admin", true);
    } else {
      alert("Senha incorreta");
    }
  }
  atualizarAdmin();
  renderizar();
};

function atualizarAdmin() {
  areaAdmin.style.display = isAdmin ? "block" : "none";
  statusAdmin.textContent = isAdmin ? "Modo administrador ativo" : "";
}

atualizarAdmin();

// CADASTRAR
btnCadastrar.onclick = () => {
  if (!isAdmin) return;

  if (!titulo.value || !descricao.value || !quantidade.value || foto.files.length === 0) {
    alert("Preencha todos os campos");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    produtos.push({
      titulo: titulo.value,
      descricao: descricao.value,
      quantidade: Number(quantidade.value),
      foto: reader.result
    });
    salvar();
    limpar();
  };
  reader.readAsDataURL(foto.files[0]);
};

function limpar() {
  titulo.value = "";
  descricao.value = "";
  quantidade.value = "";
  foto.value = "";
}

// BUSCA
busca.oninput = () => renderizar();

// QUANTIDADE
function alterarQuantidade(index, valor) {
  if (!isAdmin) return;
  produtos[index].quantidade += valor;
  if (produtos[index].quantidade < 0) produtos[index].quantidade = 0;
  salvar();
}

// APAGAR
function apagarProduto(index) {
  if (!isAdmin) return;
  if (confirm("Deseja apagar este produto?")) {
    produtos.splice(index, 1);
    salvar();
  }
}

// EDITAR
function editarProduto(index) {
  if (!isAdmin) return;
  const p = produtos[index];

  const novoNome = prompt("Nome:", p.titulo);
  const novaDesc = prompt("Descrição:", p.descricao);
  const novaQtd = prompt("Quantidade:", p.quantidade);

  if (novoNome && novaDesc && novaQtd !== null) {
    p.titulo = novoNome;
    p.descricao = novaDesc;
    p.quantidade = Number(novaQtd);
    salvar();
  }
}

// SALVAR + RENDER
function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
  renderizar();
}

function renderizar() {
  lista.innerHTML = "";
  const termo = busca.value.toLowerCase();

  produtos.forEach((p, index) => {
    if (!p.titulo.toLowerCase().includes(termo)) return;

    lista.innerHTML += `
      <div class="produto">
        <img src="${p.foto}">
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>

        <div class="quantidade">
          ${isAdmin ? `<button onclick="alterarQuantidade(${index}, -1)">-</button>` : ""}
          <span>${p.quantidade}</span>
          ${isAdmin ? `<button onclick="alterarQuantidade(${index}, 1)">+</button>` : ""}
        </div>

        ${isAdmin ? `
          <div class="acoes">
            <button class="btn-editar" onclick="editarProduto(${index})">Editar</button>
            <button class="btn-apagar" onclick="apagarProduto(${index})">Apagar</button>
          </div>` : ""}
      </div>
    `;
  });
}

renderizar();
