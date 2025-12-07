function login() {
  if (loginUser.value === "admin" && loginPass.value === "1234") {
    localStorage.setItem("admin", "true");
    loginScreen.style.display = "none";
    loadTable();
  } else alert("Login inválido");
}

function logout() {
  localStorage.removeItem("admin");
  location.reload();
}

function toggleDark() {
  document.body.dataset.theme =
    document.body.dataset.theme === "light" ? "dark" : "light";
}

if (localStorage.getItem("admin") === "true") {
  loginScreen.style.display = "none";
}
