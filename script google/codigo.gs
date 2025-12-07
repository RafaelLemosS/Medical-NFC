function doGet(e) {
  const sheet = getSheet();
  const data = loadData(sheet);

  // LISTAR TODOS
  if (e.parameter.all === "true") {
    return respostaJSON(true, data);
  }

  // BUSCAR POR ID FIXO
  if (e.parameter.id) {
    const id = String(e.parameter.id);
    const match = data.find(r => String(r.id) === id);

    if (!match) {
      return respostaJSON(false, "ID não encontrado.");
    }

    return respostaJSON(true, match);
  }

  return respostaJSON(false, "Parâmetros inválidos.");
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const sheet = getSheet();
  const data = loadData(sheet);

  // ATUALIZAR REGISTRO
  if (body.action === "update") {
    const row = Number(body.row);
    const d = body.data;

    const header = getHeader(sheet);

    Object.keys(d).forEach(key => {
      const colIndex = header.indexOf(key);
      if (colIndex !== -1) {
        sheet.getRange(row, colIndex + 1).setValue(d[key]);
      }
    });

    return respostaJSON(true, "Atualizado com sucesso!");
  }

  // DELETAR REGISTRO
  if (body.action === "delete") {
    const row = Number(body.row);
    sheet.deleteRow(row);
    return respostaJSON(true, "Registro excluído.");
  }

  // CRIAR REGISTRO
  if (body.action === "create") {
    const d = body.data;
    const header = getHeader(sheet);

    // Montar linha na ordem exata das colunas
    const novaLinha = header.map(col => {
      if (col === "ID") return d.id || Utilities.getUuid();
      return d[col] || "";
    });

    // Inserir nova linha
    sheet.appendRow(novaLinha);

    return respostaJSON(true, "Registro criado com sucesso!");
  }

  return respostaJSON(false, "Ação inválida.");
}

//////////////////////////////////////////////////////
// FUNÇÕES AUXILIARES
//////////////////////////////////////////////////////

function getSheet() {
  const ss = SpreadsheetApp.openByUrl("LINK");
  return ss.getSheetByName("Respostas ao formulário 1"); // ajuste se necessário
}

function getHeader(sheet) {
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
}

function loadData(sheet) {
  const values = sheet.getDataRange().getValues();
  const header = values[0];

  const data = [];

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const obj = {};

    header.forEach((col, index) => {
      obj[col] = row[index];
    });

    obj._rowNumber = i + 1; // linha real na planilha

    // 🔥 GARANTIR ID FIXO (UUID)
    if (!obj.ID || obj.ID === "") {
      obj.ID = Utilities.getUuid();
      const col = header.indexOf("ID") + 1;
      sheet.getRange(obj._rowNumber, col).setValue(obj.ID);
    }

    // padronizar chave
    obj.id = obj.ID;

    data.push(obj);
  }

  return data;
}

function respostaJSON(success, data) {
  return ContentService.createTextOutput(
    JSON.stringify({ success, data })
  ).setMimeType(ContentService.MimeType.JSON);
}
