const API_URL =
  "https://script.google.com/macros/s/AKfycbzOd9fVa2Ix5EqGFvGA3zkFOQf4hQVvaaCz2IzEV1Zv9vH6UWdE1i9tYjY--i14o1D-/exec";

async function apiGetAll() {
  const r = await fetch(API_URL + "?all=true");
  return await r.json();
}

async function apiGetById(id) {
  const r = await fetch(API_URL + "?id=" + id);
  return await r.json();
}

async function apiCreate(data) {
  const r = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "create", data }),
  });
  return await r.json();
}

async function apiUpdate(row, data) {
  const r = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "update", row, data }),
  });
  return await r.json();
}

async function apiDelete(row) {
  const r = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "delete", row }),
  });
  return await r.json();
}
