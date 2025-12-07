function abrirNovoCadastro() {
  newModal.innerHTML = modalNovoHTML();
  newModal.style.display = "flex";
}

function fecharNovo() {
  newModal.style.display = "none";
}

function salvarNovoCadastro() {
  const novo = {
    id: uuidv4(),
    Name: document.getElementById("new_name").value,
    Email: document.getElementById("new_email").value,
    "Phone Number": document.getElementById("new_phone").value,
    "Emergency Contact Name": document.getElementById("new_contact_name").value,
    "Emergency Contact Number":
      document.getElementById("new_contact_number").value,
    "Blood Type": document.getElementById("new_blood").value,
    Allergies: document.getElementById("new_allergies").value,
    Conditions: document.getElementById("new_conditions").value,
    Medications: document.getElementById("new_medications").value,
  };

  apiCreate(novo).then(() => {
    fecharNovo();
    loadTable();
    alert("Cadastro criado!");
  });
}
