let DATA = [];

async function loadTable() {
  const json = await apiGetAll();

  if (!json.success) {
    alert("Erro ao carregar registros");
    return;
  }

  DATA = json.data;
  renderTable(DATA);
}

function abrirCard(id) {
  window.location.href = `http://rafaells.dev/medicalnfc/cards/index.html?id=${id}`;
}

function renderTable(list) {
  const tbody = document.querySelector("#tabela tbody");
  tbody.innerHTML = "";

  list.forEach((d) => {
    tbody.innerHTML += `
        <tr>
            <td>${d.ID}</td>
            <td>${d.Name}</td>
            <td>${d.Email}</td>
            <td>${d["Phone Number"]}</td>
            <td>${d["Blood Type"]}</td>
            <td>${d["Emergency Contact Name"]}</td>
            <td>
                <button class="edit-btn" onclick="editar('${d.ID}')">Editar</button>
                <button class="card-btn" onclick="abrirCard('${d.ID}')">Card</button>
                <button class="delete-btn" onclick="confirmDelete(${d._rowNumber})">Excluir</button>
            </td>
        </tr>`;
  });
}
