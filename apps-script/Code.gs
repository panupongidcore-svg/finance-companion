const WEBAPP_SHEETS = {
  transactions: {
    name: "WebApp_Transactions",
    headers: ["id", "type", "date", "title", "category", "amount", "account"]
  },
  installmentPlans: {
    name: "WebApp_Installments",
    headers: ["id", "name", "totalInstallments", "paidInstallments", "installmentAmount", "startMonth"]
  },
  debtLogs: {
    name: "WebApp_Debts",
    headers: ["id", "direction", "date", "title", "amount", "counterparty"]
  },
  meta: {
    name: "WebApp_Meta",
    headers: ["key", "value"]
  }
};

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "ping";

  try {
    if (action === "ping") {
      return jsonOutput_({
        ok: true,
        action: "ping",
        spreadsheetId: SpreadsheetApp.getActiveSpreadsheet().getId(),
        spreadsheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
        updatedAt: getMetaValue_("updatedAt") || ""
      });
    }

    if (action === "load") {
      return jsonOutput_({
        ok: true,
        action: "load",
        updatedAt: getMetaValue_("updatedAt") || "",
        state: loadState_()
      });
    }

    return jsonOutput_({
      ok: false,
      error: "Unsupported action"
    });
  } catch (error) {
    return jsonOutput_({
      ok: false,
      error: error.message
    });
  }
}

function doPost(e) {
  const action = (e && e.parameter && e.parameter.action) || "";

  try {
    if (action !== "save") {
      return jsonOutput_({
        ok: false,
        error: "Unsupported action"
      });
    }

    const payload = parsePayload_(e);
    if (!payload || !payload.state) {
      throw new Error("Missing payload.state");
    }

    saveState_(payload.state);
    const updatedAt = payload.updatedAt || new Date().toISOString();
    setMetaValue_("updatedAt", updatedAt);

    return jsonOutput_({
      ok: true,
      action: "save",
      updatedAt: updatedAt
    });
  } catch (error) {
    return jsonOutput_({
      ok: false,
      error: error.message
    });
  }
}

function setupWebAppSheets() {
  ensureAllSheets_();
}

function loadState_() {
  ensureAllSheets_();

  return {
    transactions: readObjects_(WEBAPP_SHEETS.transactions),
    installmentPlans: readObjects_(WEBAPP_SHEETS.installmentPlans),
    debtLogs: readObjects_(WEBAPP_SHEETS.debtLogs)
  };
}

function saveState_(state) {
  ensureAllSheets_();

  writeObjects_(WEBAPP_SHEETS.transactions, state.transactions || []);
  writeObjects_(WEBAPP_SHEETS.installmentPlans, state.installmentPlans || []);
  writeObjects_(WEBAPP_SHEETS.debtLogs, state.debtLogs || []);
}

function ensureAllSheets_() {
  ensureSheet_(WEBAPP_SHEETS.transactions);
  ensureSheet_(WEBAPP_SHEETS.installmentPlans);
  ensureSheet_(WEBAPP_SHEETS.debtLogs);
  ensureSheet_(WEBAPP_SHEETS.meta);
}

function ensureSheet_(definition) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(definition.name);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(definition.name);
  }

  sheet.hideSheet();

  const headerRange = sheet.getRange(1, 1, 1, definition.headers.length);
  headerRange.setValues([definition.headers]);
  headerRange.setFontWeight("bold");

  return sheet;
}

function readObjects_(definition) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(definition.name);
  if (!sheet) {
    return [];
  }

  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return [];
  }

  const values = sheet.getRange(2, 1, lastRow - 1, definition.headers.length).getValues();
  return values
    .filter(function(row) {
      return row.some(function(cell) {
        return cell !== "" && cell !== null;
      });
    })
    .map(function(row) {
      return definition.headers.reduce(function(record, header, index) {
        record[header] = normalizeCellValue_(header, row[index]);
        return record;
      }, {});
    });
}

function writeObjects_(definition, records) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(definition.name);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, definition.headers.length).setValues([definition.headers]);

  if (!records.length) {
    return;
  }

  const rows = records.map(function(record) {
    return definition.headers.map(function(header) {
      return record[header] === undefined || record[header] === null ? "" : record[header];
    });
  });

  sheet.getRange(2, 1, rows.length, definition.headers.length).setValues(rows);
}

function parsePayload_(e) {
  if (e && e.parameter && e.parameter.payload) {
    return JSON.parse(e.parameter.payload);
  }

  if (e && e.postData && e.postData.contents) {
    return JSON.parse(e.postData.contents);
  }

  return null;
}

function getMetaValue_(key) {
  const rows = readObjects_(WEBAPP_SHEETS.meta);
  const match = rows.find(function(row) {
    return row.key === key;
  });
  return match ? String(match.value || "") : "";
}

function setMetaValue_(key, value) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(WEBAPP_SHEETS.meta.name);
  const rows = readObjects_(WEBAPP_SHEETS.meta).filter(function(row) {
    return row.key !== key;
  });
  rows.push({ key: key, value: value });
  writeObjects_(WEBAPP_SHEETS.meta, rows);
}

function normalizeCellValue_(header, value) {
  if (header === "amount" || header === "installmentAmount") {
    return Number(value || 0);
  }

  if (header === "totalInstallments" || header === "paidInstallments") {
    return Number(value || 0);
  }

  return value;
}

function jsonOutput_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
