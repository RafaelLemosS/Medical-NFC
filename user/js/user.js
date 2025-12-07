const API_URL =
  "https://script.google.com/macros/s/AKfycbzOd9fVa2Ix5EqGFvGA3zkFOQf4hQVvaaCz2IzEV1Zv9vH6UWdE1i9tYjY--i14o1D-/exec";

// Captura ID via query string ?id=XXXX
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

// Elementos HTML
const nomeEl = document.getElementById("nome");
const idEl = document.getElementById("id");
const foneEl = document.getElementById("fone");
const emailEl = document.getElementById("email");
const sangueEl = document.getElementById("sangue");
const emergNomeEl = document.getElementById("emerg_nome");
const emergFoneEl = document.getElementById("emerg_fone");
const alergiasEl = document.getElementById("alergias");
const condicoesEl = document.getElementById("condicoes");
const medicacoesEl = document.getElementById("medicacoes");

const detailsEl = document.getElementById("details");
const erroEl = document.getElementById("erro");

async function carregarCard() {
  if (!userId) {
    nomeEl.innerText = "ID não informado";
    erroEl.style.display = "block";
    erroEl.innerText = "Adicione ?id=SEU_ID na URL";
    return;
  }

  try {
    const resp = await fetch(API_URL + "?id=" + encodeURIComponent(userId));
    const json = await resp.json();

    if (!json.success) {
      nomeEl.innerText = "Registro não encontrado";
      erroEl.style.display = "block";
      erroEl.innerText = "Nenhum registro encontrado para o ID: " + userId;
      return;
    }

    const d = json.data;

    nomeEl.innerText = d["Name"] || "Sem nome";
    idEl.innerText = "ID: " + (d.ID || d.id || userId);

    foneEl.innerText = d["Phone Number"] || "Não informado";
    emailEl.innerText =
      d["Email"] || d["Endereço de e-mail"] || "Não informado";
    sangueEl.innerText = d["Blood Type"] || "Não informado";

    emergNomeEl.innerText = d["Emergency Contact Name"] || "Não informado";
    emergFoneEl.innerText = d["Emergency Contact Number"] || "Não informado";

    alergiasEl.innerText = d["Allergies"] || "Nenhuma";
    condicoesEl.innerText = d["Conditions"] || "Nenhuma";
    medicacoesEl.innerText = d["Medications"] || "Nenhuma";

    detailsEl.style.display = "block";
  } catch (err) {
    nomeEl.innerText = "Erro ao carregar dados";
    erroEl.style.display = "block";
    erroEl.innerText = "Falha ao conectar ao servidor.";
  }
}

carregarCard();
