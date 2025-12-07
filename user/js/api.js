const API_URL =
  "https://script.google.com/macros/s/AKfycbzOd9fVa2Ix5EqGFvGA3zkFOQf4hQVvaaCz2IzEV1Zv9vH6UWdE1i9tYjY--i14o1D-/exec";

async function apiGetAll() {
  return await fetch(API_URL + "?all=true").then((r) => r.json());
}

async function apiGetById(id) {
  return await fetch(API_URL + "?id=" + id).then((r) => r.json());
}

async function apiCreate(data) {
  return await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "create", data }),
  }).then((r) => r.json());
}

async function apiUpdate(row, data) {
  return await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "update", row, data }),
  }).then((r) => r.json());
}

async function apiDelete(row) {
  return await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "delete", row }),
  }).then((r) => r.json());
}
