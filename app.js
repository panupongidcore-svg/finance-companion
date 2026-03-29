const STORAGE_KEY = "finance-sheet-webapp-v1";
const SYNC_SETTINGS_KEY = "finance-sheet-sync-settings-v1";
const GOOGLE_SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const ACCOUNT_OPTIONS = ["", "SCB", "KBank", "Make", "KTB", "TMN KKP", "LHB", "Dime!", "Dime! USD", "SCB Fund Click"];
const SHEETS_SYNC_LAYOUT = {
  transactions: {
    title: "WebApp_Transactions",
    headers: ["id", "type", "date", "title", "category", "amount", "account"]
  },
  installmentPlans: {
    title: "WebApp_Installments",
    headers: ["id", "name", "totalInstallments", "paidInstallments", "installmentAmount", "startMonth"]
  },
  debtLogs: {
    title: "WebApp_Debts",
    headers: ["id", "direction", "date", "title", "amount", "counterparty"]
  },
  meta: {
    title: "WebApp_Meta",
    headers: ["key", "value"]
  }
};
const CATEGORY_OPTIONS = {
  income: ["เงินเดือน", "โบนัส", "อื่นๆ"],
  expense: [
    "ประกันสังคม",
    "ค่าอาหาร",
    "ค่าห้อง/ไฟ/น้ำ",
    "ค่าเน็ต/มือถือ",
    "ส่งกลับบ้าน",
    "ออม",
    "ซื้อของ",
    "ผ่อน",
    "ภาษี",
    "กองทุน",
    "กยศ.",
    "ค่าเดินทาง"
  ],
  saving: ["เก็บ", "ยืม", "ลงทุน", "ขายกองทุน"]
};

const seedState = {
  transactions: [
    { id: "tx-2025-01-01", type: "income", date: "2025-01-30", title: "เงินเดือน", category: "เงินเดือน", amount: 31790, account: "TMN KKP" },
    { id: "tx-2025-01-02", type: "expense", date: "2025-01-30", title: "ค่าอาหาร", category: "ค่าอาหาร", amount: 6200, account: "" },
    { id: "tx-2025-01-03", type: "expense", date: "2025-01-30", title: "ค่าห้อง", category: "ค่าห้อง/ไฟ/น้ำ", amount: 2000, account: "" },
    { id: "tx-2025-01-04", type: "expense", date: "2025-01-30", title: "ค่าเน็ต", category: "ค่าเน็ต/มือถือ", amount: 600, account: "" },
    { id: "tx-2025-01-05", type: "expense", date: "2025-01-30", title: "ส่งกลับบ้าน", category: "ส่งกลับบ้าน", amount: 5000, account: "" },
    { id: "tx-2025-01-06", type: "expense", date: "2025-01-30", title: "ค่าเดินทาง", category: "ค่าเดินทาง", amount: 1500, account: "" },
    { id: "tx-2025-01-07", type: "expense", date: "2025-01-30", title: "ประกันสังคม", category: "ประกันสังคม", amount: 750, account: "" },
    { id: "tx-2025-01-08", type: "expense", date: "2025-01-30", title: "ชำระ กยศ", category: "กยศ.", amount: 900, account: "" },
    { id: "tx-2025-01-09", type: "saving", date: "2025-01-30", title: "ออม", category: "เก็บ", amount: 4000, account: "TMN KKP" },
    { id: "tx-2025-02-01", type: "income", date: "2025-02-28", title: "เงินเดือน", category: "เงินเดือน", amount: 31790, account: "TMN KKP" },
    { id: "tx-2025-02-02", type: "expense", date: "2025-02-28", title: "ค่าอาหาร", category: "ค่าอาหาร", amount: 6200, account: "" },
    { id: "tx-2025-02-03", type: "expense", date: "2025-02-28", title: "ค่าห้อง", category: "ค่าห้อง/ไฟ/น้ำ", amount: 2000, account: "" },
    { id: "tx-2025-02-04", type: "expense", date: "2025-02-28", title: "ค่าเน็ต", category: "ค่าเน็ต/มือถือ", amount: 600, account: "" },
    { id: "tx-2025-02-05", type: "expense", date: "2025-02-28", title: "ส่งกลับบ้าน", category: "ส่งกลับบ้าน", amount: 5000, account: "" },
    { id: "tx-2025-02-06", type: "expense", date: "2025-02-28", title: "ค่าเดินทาง", category: "ค่าเดินทาง", amount: 1500, account: "" },
    { id: "tx-2025-02-07", type: "expense", date: "2025-02-28", title: "ประกันสังคม", category: "ประกันสังคม", amount: 750, account: "" },
    { id: "tx-2025-02-08", type: "expense", date: "2025-02-28", title: "ซื้อของเข้าห้อง", category: "ซื้อของ", amount: 2600, account: "" },
    { id: "tx-2025-02-09", type: "saving", date: "2025-02-28", title: "ออม", category: "เก็บ", amount: 3000, account: "TMN KKP" },
    { id: "tx-2025-03-01", type: "income", date: "2025-03-31", title: "เงินเดือน", category: "เงินเดือน", amount: 31790, account: "TMN KKP" },
    { id: "tx-2025-03-02", type: "income", date: "2025-03-31", title: "2025 โบนัส Q1", category: "โบนัส", amount: 14826, account: "TMN KKP" },
    { id: "tx-2025-03-03", type: "expense", date: "2025-03-31", title: "ค่าอาหาร", category: "ค่าอาหาร", amount: 6200, account: "" },
    { id: "tx-2025-03-04", type: "expense", date: "2025-03-31", title: "ค่าห้อง", category: "ค่าห้อง/ไฟ/น้ำ", amount: 2000, account: "" },
    { id: "tx-2025-03-05", type: "expense", date: "2025-03-31", title: "ค่าเน็ต", category: "ค่าเน็ต/มือถือ", amount: 600, account: "" },
    { id: "tx-2025-03-06", type: "expense", date: "2025-03-31", title: "ส่งกลับบ้าน", category: "ส่งกลับบ้าน", amount: 5000, account: "" },
    { id: "tx-2025-03-07", type: "expense", date: "2025-03-31", title: "ประกันสังคม", category: "ประกันสังคม", amount: 750, account: "" },
    { id: "tx-2025-03-08", type: "expense", date: "2025-03-31", title: "ค่าเดินทาง", category: "ค่าเดินทาง", amount: 1500, account: "" },
    { id: "tx-2025-03-09", type: "saving", date: "2025-03-31", title: "ออม", category: "เก็บ", amount: 5000, account: "TMN KKP" },
    { id: "tx-2025-03-10", type: "saving", date: "2025-03-31", title: "ซื้อกองทุน", category: "ลงทุน", amount: 1500, account: "SCB" },
    { id: "tx-2025-04-01", type: "income", date: "2025-04-30", title: "เงินเดือน", category: "เงินเดือน", amount: 31790, account: "TMN KKP" },
    { id: "tx-2025-04-02", type: "expense", date: "2025-04-30", title: "ค่าอาหาร", category: "ค่าอาหาร", amount: 6200, account: "" },
    { id: "tx-2025-04-03", type: "expense", date: "2025-04-30", title: "ค่าห้อง", category: "ค่าห้อง/ไฟ/น้ำ", amount: 2000, account: "" },
    { id: "tx-2025-04-04", type: "expense", date: "2025-04-30", title: "ค่าเน็ต", category: "ค่าเน็ต/มือถือ", amount: 600, account: "" },
    { id: "tx-2025-04-05", type: "expense", date: "2025-04-30", title: "ส่งกลับบ้าน", category: "ส่งกลับบ้าน", amount: 5000, account: "" },
    { id: "tx-2025-04-06", type: "expense", date: "2025-04-30", title: "ประกันสังคม", category: "ประกันสังคม", amount: 750, account: "" },
    { id: "tx-2025-04-07", type: "expense", date: "2025-04-30", title: "ค่าเดินทาง", category: "ค่าเดินทาง", amount: 1500, account: "" },
    { id: "tx-2025-04-08", type: "expense", date: "2025-04-30", title: "iPad Air 6", category: "ผ่อน", amount: 1950, account: "บัตรเครดิต" },
    { id: "tx-2025-04-09", type: "saving", date: "2025-04-30", title: "ออม", category: "เก็บ", amount: 4000, account: "TMN KKP" },
    { id: "tx-2025-05-01", type: "income", date: "2025-05-30", title: "เงินเดือน", category: "เงินเดือน", amount: 31790, account: "TMN KKP" },
    { id: "tx-2025-05-02", type: "income", date: "2025-05-30", title: "2025 โบนัส Q1", category: "โบนัส", amount: 14826, account: "TMN KKP" },
    { id: "tx-2025-05-03", type: "expense", date: "2025-05-30", title: "ภาษี", category: "ภาษี", amount: 922.63, account: "" },
    { id: "tx-2025-05-04", type: "expense", date: "2025-05-30", title: "ประกันสังคม", category: "ประกันสังคม", amount: 750, account: "" },
    { id: "tx-2025-05-05", type: "expense", date: "2025-05-30", title: "ค่าอาหาร", category: "ค่าอาหาร", amount: 6200, account: "" },
    { id: "tx-2025-05-06", type: "expense", date: "2025-05-30", title: "ค่าห้อง", category: "ค่าห้อง/ไฟ/น้ำ", amount: 2000, account: "" },
    { id: "tx-2025-05-07", type: "expense", date: "2025-05-30", title: "ค่าเน็ต", category: "ค่าเน็ต/มือถือ", amount: 600, account: "" },
    { id: "tx-2025-05-08", type: "expense", date: "2025-05-30", title: "ส่งกลับบ้าน", category: "ส่งกลับบ้าน", amount: 5000, account: "" },
    { id: "tx-2025-05-09", type: "expense", date: "2025-05-30", title: "กองทุนสำรองเลี้ยงชีพ", category: "กองทุน", amount: 1580, account: "" },
    { id: "tx-2025-05-10", type: "expense", date: "2025-05-30", title: "ค่าเดินทาง", category: "ค่าเดินทาง", amount: 1500, account: "" },
    { id: "tx-2025-05-11", type: "expense", date: "2025-05-30", title: "ชำระ กยศ", category: "กยศ.", amount: 900, account: "" },
    { id: "tx-2025-05-12", type: "expense", date: "2025-05-30", title: "iPad Air 6", category: "ผ่อน", amount: 1950, account: "บัตรเครดิต" },
    { id: "tx-2025-05-13", type: "saving", date: "2025-05-30", title: "SCBS&P500E", category: "ลงทุน", amount: 500, account: "SCB" },
    { id: "tx-2025-05-14", type: "saving", date: "2025-05-30", title: "ออม", category: "เก็บ", amount: 5000, account: "TMN KKP" },
    { id: "tx-2025-05-15", type: "saving", date: "2025-05-30", title: "ออมโบนัส", category: "เก็บ", amount: 5000, account: "TMN KKP" },
    { id: "tx-2025-05-16", type: "saving", date: "2025-05-30", title: "ซื้อกองทุน", category: "ลงทุน", amount: 500, account: "SCB" },
    { id: "tx-2025-05-17", type: "saving", date: "2025-05-30", title: "เก็บออมโบนัส", category: "เก็บ", amount: 5000, account: "TMN KKP" }
  ],
  installmentPlans: [
    { id: "plan-honda", name: "Honda Click 160", totalInstallments: 24, paidInstallments: 13, installmentAmount: 2500, startMonth: "2022-08" },
    { id: "plan-iphone14", name: "iPhone 14 Pro", totalInstallments: 11, paidInstallments: 11, installmentAmount: 3723.91, startMonth: "2024-01" },
    { id: "plan-watch", name: "Apple Watch", totalInstallments: 10, paidInstallments: 10, installmentAmount: 1690, startMonth: "2024-01" },
    { id: "plan-tutorphone", name: "มือถือติว", totalInstallments: 6, paidInstallments: 6, installmentAmount: 1199.83, startMonth: "2024-01" },
    { id: "plan-ipad", name: "iPad Air 6", totalInstallments: 10, paidInstallments: 5, installmentAmount: 1950, startMonth: "2025-01" },
    { id: "plan-airpods", name: "AirPods Pro 2", totalInstallments: 10, paidInstallments: 10, installmentAmount: 1890, startMonth: "2024-01" }
  ],
  debtLogs: [
    { id: "debt-01", direction: "borrow", date: "2023-05-30", title: "ยืม", amount: 10000, counterparty: "ตัวเอง" },
    { id: "debt-02", direction: "borrow", date: "2023-06-30", title: "ยืม", amount: 1000, counterparty: "ตัวเอง" },
    { id: "debt-03", direction: "borrow", date: "2023-07-31", title: "ยืม", amount: 1000, counterparty: "ตัวเอง" },
    { id: "debt-04", direction: "borrow", date: "2024-01-29", title: "ยืม", amount: 1000, counterparty: "ตัวเอง" },
    { id: "debt-05", direction: "borrow", date: "2024-01-30", title: "ยืมซื้อมือถือแม่", amount: 5000, counterparty: "ตัวเอง" },
    { id: "debt-06", direction: "borrow", date: "2024-02-29", title: "ยืม", amount: 2000, counterparty: "ตัวเอง" },
    { id: "debt-07", direction: "borrow", date: "2024-03-30", title: "ติวยืม", amount: 5000, counterparty: "ตัวเอง" },
    { id: "debt-08", direction: "borrow", date: "2024-04-30", title: "ยืม", amount: 2000, counterparty: "ตัวเอง" },
    { id: "debt-09", direction: "borrow", date: "2024-06-17", title: "ยืม", amount: 1000, counterparty: "ตัวเอง" },
    { id: "debt-10", direction: "borrow", date: "2024-06-28", title: "สาวน้อยยืม", amount: 9000, counterparty: "สาวน้อย" },
    { id: "debt-11", direction: "borrow", date: "2024-07-25", title: "ยืม", amount: 500, counterparty: "ตัวเอง" },
    { id: "debt-12", direction: "borrow", date: "2024-08-01", title: "ยืม", amount: 4000, counterparty: "ตัวเอง" },
    { id: "debt-13", direction: "borrow", date: "2025-06-30", title: "ยืม", amount: 10000, counterparty: "ตัวเอง" },
    { id: "debt-14", direction: "borrow", date: "2025-09-09", title: "ยืม", amount: 15980, counterparty: "ตัวเอง" },
    { id: "debt-15", direction: "repay", date: "2024-04-30", title: "ติวคืน", amount: 3000, counterparty: "ตัวเอง" },
    { id: "debt-16", direction: "repay", date: "2024-04-30", title: "คืน", amount: 2000, counterparty: "ตัวเอง" },
    { id: "debt-17", direction: "repay", date: "2024-05-30", title: "คืน", amount: 4000, counterparty: "ตัวเอง" },
    { id: "debt-18", direction: "repay", date: "2024-07-01", title: "สาวน้อยคืน", amount: 1000, counterparty: "สาวน้อย" },
    { id: "debt-19", direction: "repay", date: "2024-07-16", title: "สาวน้อยคืน", amount: 500, counterparty: "สาวน้อย" },
    { id: "debt-20", direction: "repay", date: "2024-08-01", title: "สาวน้อยคืน", amount: 500, counterparty: "สาวน้อย" },
    { id: "debt-21", direction: "repay", date: "2024-08-30", title: "คืน", amount: 4000, counterparty: "ตัวเอง" },
    { id: "debt-22", direction: "repay", date: "2024-08-30", title: "คืน", amount: 500, counterparty: "ตัวเอง" },
    { id: "debt-23", direction: "repay", date: "2024-08-31", title: "สาวน้อยคืน", amount: 800, counterparty: "สาวน้อย" },
    { id: "debt-24", direction: "repay", date: "2024-09-30", title: "คืน", amount: 1000, counterparty: "ตัวเอง" },
    { id: "debt-25", direction: "repay", date: "2024-09-30", title: "สาวน้อยคืน", amount: 700, counterparty: "สาวน้อย" },
    { id: "debt-26", direction: "repay", date: "2024-10-19", title: "สาวน้อยคืน", amount: 500, counterparty: "สาวน้อย" },
    { id: "debt-27", direction: "repay", date: "2024-10-30", title: "คืน", amount: 500, counterparty: "ตัวเอง" },
    { id: "debt-28", direction: "repay", date: "2024-11-16", title: "สาวน้อยคืน", amount: 700, counterparty: "สาวน้อย" },
    { id: "debt-29", direction: "repay", date: "2024-12-16", title: "สาวน้อยคืน", amount: 500, counterparty: "สาวน้อย" },
    { id: "debt-30", direction: "repay", date: "2025-02-05", title: "สาวน้อยคืน", amount: 800, counterparty: "สาวน้อย" },
    { id: "debt-31", direction: "repay", date: "2025-03-05", title: "สาวน้อยคืน", amount: 2000, counterparty: "สาวน้อย" },
    { id: "debt-32", direction: "repay", date: "2025-04-04", title: "สาวน้อยคืน", amount: 1000, counterparty: "สาวน้อย" },
    { id: "debt-33", direction: "repay", date: "2025-08-29", title: "คืน", amount: 10000, counterparty: "ตัวเอง" },
    { id: "debt-34", direction: "repay", date: "2025-09-09", title: "คืน", amount: 15980, counterparty: "ตัวเอง" }
  ]
};

let state = loadState();
let syncSettings = loadSyncSettings();
let autoSyncTimer = null;
const oauthState = {
  accessToken: "",
  tokenClient: null
};
const syncMeta = {
  status: syncSettings.clientId && syncSettings.spreadsheetRef ? "ตั้งค่าแล้ว" : "ยังไม่ได้ตั้งค่า",
  tone: "idle"
};

const elements = {
  tabs: [...document.querySelectorAll(".tab")],
  screens: {
    dashboard: document.getElementById("dashboardSection"),
    transactions: document.getElementById("transactionsSection"),
    monthly: document.getElementById("monthlySection"),
    installments: document.getElementById("installmentsSection"),
    debts: document.getElementById("debtsSection")
  },
  summaryCards: document.getElementById("summaryCards"),
  activeMonthBadge: document.getElementById("activeMonthBadge"),
  monthlyTrend: document.getElementById("monthlyTrend"),
  expenseBreakdown: document.getElementById("expenseBreakdown"),
  monthHighlights: document.getElementById("monthHighlights"),
  installmentDonut: document.getElementById("installmentDonut"),
  installmentDonutLegend: document.getElementById("installmentDonutLegend"),
  obligationCards: document.getElementById("obligationCards"),
  transactionForm: document.getElementById("transactionForm"),
  transactionTypeInput: document.getElementById("transactionTypeInput"),
  transactionCategoryInput: document.getElementById("transactionCategoryInput"),
  transactionAccountInput: document.getElementById("transactionAccountInput"),
  transactionMonthFilter: document.getElementById("transactionMonthFilter"),
  transactionTypeFilter: document.getElementById("transactionTypeFilter"),
  transactionRows: document.getElementById("transactionRows"),
  monthlyFocusFilter: document.getElementById("monthlyFocusFilter"),
  monthlyFocusCards: document.getElementById("monthlyFocusCards"),
  monthlyRows: document.getElementById("monthlyRows"),
  installmentForm: document.getElementById("installmentForm"),
  installmentCards: document.getElementById("installmentCards"),
  debtForm: document.getElementById("debtForm"),
  debtFilter: document.getElementById("debtFilter"),
  debtCards: document.getElementById("debtCards"),
  debtRows: document.getElementById("debtRows"),
  settingsOpenBtn: document.getElementById("settingsOpenBtn"),
  settingsModal: document.getElementById("settingsModal"),
  settingsCloseBtn: document.getElementById("settingsCloseBtn"),
  exportBtn: document.getElementById("exportBtn"),
  importInput: document.getElementById("importInput"),
  resetBtn: document.getElementById("resetBtn"),
  syncForm: document.getElementById("syncForm"),
  syncClientIdInput: document.getElementById("syncClientIdInput"),
  syncSpreadsheetRefInput: document.getElementById("syncSpreadsheetRefInput"),
  autoSyncCheckbox: document.getElementById("autoSyncCheckbox"),
  syncStatusBadge: document.getElementById("syncStatusBadge"),
  syncHelpText: document.getElementById("syncHelpText"),
  authorizeGoogleBtn: document.getElementById("authorizeGoogleBtn"),
  revokeGoogleBtn: document.getElementById("revokeGoogleBtn"),
  pullSyncBtn: document.getElementById("pullSyncBtn"),
  pushSyncBtn: document.getElementById("pushSyncBtn")
};

const viewState = {
  section: "dashboard",
  transactionMonth: "all",
  transactionType: "all",
  monthlyFocus: "latest",
  debtFilter: "all"
};

bindEvents();
renderApp();

function bindEvents() {
  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      viewState.section = tab.dataset.section;
      syncVisibleSection();
    });
  });

  elements.settingsOpenBtn.addEventListener("click", openSettingsModal);
  elements.settingsCloseBtn.addEventListener("click", closeSettingsModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.settingsModal.hidden) {
      closeSettingsModal();
    }
  });

  elements.syncForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    syncSettings = {
      clientId: String(data.get("clientId") || "").trim(),
      spreadsheetRef: String(data.get("spreadsheetRef") || "").trim(),
      autoSync: data.get("autoSync") === "on"
    };
    oauthState.accessToken = "";
    oauthState.tokenClient = null;
    saveSyncSettings();
    setSyncMeta(
      syncSettings.clientId && syncSettings.spreadsheetRef ? "บันทึกการตั้งค่า OAuth แล้ว" : "ล้างค่า OAuth แล้ว",
      "idle"
    );
    renderSyncPanel();
  });

  elements.authorizeGoogleBtn.addEventListener("click", () => {
    authorizeGoogle();
  });

  elements.revokeGoogleBtn.addEventListener("click", () => {
    disconnectGoogle();
  });

  elements.pullSyncBtn.addEventListener("click", () => {
    pullStateFromGoogleSheets();
  });

  elements.pushSyncBtn.addEventListener("click", () => {
    pushStateToGoogleSheets();
  });

  elements.transactionTypeInput.addEventListener("change", (event) => {
    renderTransactionCategoryOptions(event.target.value);
  });

  elements.transactionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    state.transactions.push({
      id: uid("tx"),
      type: data.get("type"),
      date: data.get("date"),
      title: data.get("title").trim(),
      category: data.get("category").trim(),
      amount: parseDecimal(data.get("amount")),
      account: data.get("account").trim()
    });
    persistState();
    event.currentTarget.reset();
    renderApp();
  });

  elements.installmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const totalInstallments = Math.max(1, Number(data.get("totalInstallments")) || 1);
    const paidInstallments = clampNumber(Number(data.get("paidInstallments")) || 0, 0, totalInstallments);
    const installmentAmount = Math.max(0, parseDecimal(data.get("installmentAmount")));

    state.installmentPlans.push({
      id: uid("plan"),
      name: String(data.get("name") || "").trim() || "แผนผ่อนใหม่",
      totalInstallments,
      paidInstallments,
      installmentAmount,
      startMonth: normalizeMonthValue(data.get("startMonth"))
    });
    persistState();
    event.currentTarget.reset();
    renderApp();
  });

  elements.debtForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    state.debtLogs.push({
      id: uid("debt"),
      direction: data.get("direction"),
      date: data.get("date"),
      title: data.get("title").trim(),
      amount: parseDecimal(data.get("amount")),
      counterparty: data.get("counterparty").trim()
    });
    persistState();
    event.currentTarget.reset();
    renderApp();
  });

  elements.transactionMonthFilter.addEventListener("change", (event) => {
    viewState.transactionMonth = event.target.value;
    renderTransactions();
  });

  elements.transactionTypeFilter.addEventListener("change", (event) => {
    viewState.transactionType = event.target.value;
    renderTransactions();
  });

  elements.monthlyFocusFilter.addEventListener("change", (event) => {
    viewState.monthlyFocus = event.target.value;
    renderMonthly();
  });

  elements.debtFilter.addEventListener("change", (event) => {
    viewState.debtFilter = event.target.value;
    renderDebts();
  });

  elements.exportBtn.addEventListener("click", exportState);

  elements.importInput.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.transactions || !parsed.installmentPlans || !parsed.debtLogs) {
        throw new Error("ไฟล์ไม่ตรงรูปแบบ");
      }
      state = parsed;
      persistState();
      renderApp();
    } catch (error) {
      window.alert(`Import ไม่สำเร็จ: ${error.message}`);
    } finally {
      event.target.value = "";
    }
  });

  elements.resetBtn.addEventListener("click", () => {
    if (!window.confirm("ต้องการรีเซ็ตกลับไปเป็นข้อมูลตัวอย่างใช่ไหม")) {
      return;
    }
    state = cloneSeed();
    persistState();
    renderApp();
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) {
      return;
    }

    const action = target.dataset.action;
    const id = target.dataset.id;

    if (action === "close-settings") {
      closeSettingsModal();
      return;
    }

    if (action === "delete-transaction") {
      state.transactions = state.transactions.filter((item) => item.id !== id);
    }

    if (action === "delete-plan") {
      state.installmentPlans = state.installmentPlans.filter((item) => item.id !== id);
    }

    if (action === "delete-debt") {
      state.debtLogs = state.debtLogs.filter((item) => item.id !== id);
    }

    if (action === "pay-installment") {
      const plan = state.installmentPlans.find((item) => item.id === id);
      if (plan && plan.paidInstallments < plan.totalInstallments) {
        plan.paidInstallments += 1;
        state.transactions.push({
          id: uid("tx"),
          type: "expense",
          date: todayISO(),
          title: plan.name,
          category: "ผ่อน",
          amount: plan.installmentAmount,
          account: "บันทึกจากแผนผ่อน"
        });
      }
    }

    persistState();
    renderApp();
  });
}

function openSettingsModal() {
  elements.settingsModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSettingsModal() {
  elements.settingsModal.hidden = true;
  document.body.style.overflow = "";
}

function renderApp() {
  syncVisibleSection();
  renderSyncPanel();
  renderTransactionCategoryOptions(elements.transactionTypeInput.value);
  renderTransactionAccountOptions();
  renderDashboard();
  renderTransactions();
  renderMonthly();
  renderInstallments();
  renderDebts();
}

function syncVisibleSection() {
  elements.tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.section === viewState.section);
  });

  Object.entries(elements.screens).forEach(([name, node]) => {
    node.classList.toggle("is-active", name === viewState.section);
  });
}

function renderSyncPanel() {
  elements.syncClientIdInput.value = syncSettings.clientId || "";
  elements.syncSpreadsheetRefInput.value = syncSettings.spreadsheetRef || "";
  elements.autoSyncCheckbox.checked = Boolean(syncSettings.autoSync);
  elements.syncStatusBadge.textContent = syncMeta.status;
  elements.syncStatusBadge.className = `pill-note sync-status sync-${syncMeta.tone}`;

  const helpParts = [];
  helpParts.push(syncSettings.clientId ? "มี OAuth Client ID แล้ว" : "ยังไม่ได้ใส่ OAuth Client ID");
  helpParts.push(syncSettings.spreadsheetRef ? "มี Spreadsheet เป้าหมายแล้ว" : "ยังไม่ได้ใส่ Spreadsheet URL/ID");
  helpParts.push(oauthState.accessToken ? "เชื่อม Google อยู่" : "ยังไม่ได้ authorize Google");
  helpParts.push(syncSettings.autoSync ? "Auto-sync เปิดอยู่" : "Auto-sync ปิดอยู่");
  elements.syncHelpText.textContent = helpParts.join(" • ");
}

function renderTransactionCategoryOptions(type, selectedValue = "") {
  const options = CATEGORY_OPTIONS[type] || [];
  const fallbackValue = selectedValue && options.includes(selectedValue) ? selectedValue : options[0] || "";

  elements.transactionCategoryInput.innerHTML = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");

  elements.transactionCategoryInput.value = fallbackValue;
}

function renderTransactionAccountOptions(selectedValue = "") {
  elements.transactionAccountInput.innerHTML = ACCOUNT_OPTIONS
    .map((option) => {
      if (!option) {
        return `<option value="">ไม่ระบุ</option>`;
      }
      return `<option value="${option}">${option}</option>`;
    })
    .join("");

  elements.transactionAccountInput.value = ACCOUNT_OPTIONS.includes(selectedValue) ? selectedValue : "";
}

function renderDashboard() {
  const monthly = getMonthlyRollups();
  const latest = monthly[0];
  const currentYear = latest ? latest.month.slice(0, 4) : new Date().getFullYear().toString();
  const yearRows = monthly.filter((row) => row.month.startsWith(currentYear));
  const yearlyBonus = state.transactions
    .filter((item) => item.type === "income" && item.category === "โบนัส" && item.date.startsWith(currentYear))
    .reduce((total, item) => total + item.amount, 0);
  const totalIncome = sumBy(yearRows, "income");
  const totalExpense = sumBy(yearRows, "expense");
  const totalSaving = sumBy(yearRows, "saving");
  const balance = latest ? latest.balance : 0;
  const debtSummary = getDebtSummary();
  const planSummary = getInstallmentSummary();

  elements.activeMonthBadge.textContent = latest
    ? `เดือนล่าสุด ${formatMonth(latest.month)}`
    : "ยังไม่มีข้อมูล";

  elements.summaryCards.innerHTML = [
    summaryCard("รายรับเดือนล่าสุด", latest?.income ?? 0, "accent"),
    summaryCard("รายจ่ายเดือนล่าสุด", latest?.expense ?? 0, "rose"),
    summaryCard("คงเหลือเดือนล่าสุด", balance, "teal"),
    summaryCard("ออม / ลงทุนเดือนล่าสุด", latest?.saving ?? 0, ""),
    summaryCard(`รายรับทั้งปี ${currentYear}`, totalIncome, "accent"),
    summaryCard(`โบนัสทั้งปี ${currentYear}`, yearlyBonus, ""),
    summaryCard(`รายจ่ายทั้งปี ${currentYear}`, totalExpense, "rose"),
    summaryCard(`ออมทั้งปี ${currentYear}`, totalSaving, ""),
    summaryCard("หนี้คงเหลือ", debtSummary.outstanding, "teal")
  ].join("");

  renderTrend(monthly);
  renderExpenseBreakdown(latest?.month);
  renderMonthHighlights(latest?.month);
  renderInstallmentDonut(planSummary);
  renderObligations(planSummary, debtSummary);
}

function renderTrend(monthly) {
  if (!monthly.length) {
    elements.monthlyTrend.innerHTML = emptyState("ยังไม่มีข้อมูลรายเดือน");
    return;
  }

  const maxIncome = Math.max(...monthly.map((item) => item.income), 1);
  elements.monthlyTrend.innerHTML = monthly
    .slice(0, 6)
    .reverse()
    .map((item) => {
      const width = (item.income / maxIncome) * 100;
      return `
        <div class="trend-row">
          <div class="trend-top">
            <strong>${formatMonth(item.month)}</strong>
            <span class="muted">คงเหลือ ${formatCurrency(item.balance)}</span>
          </div>
          <div class="trend-bar-track">
            <div class="trend-bar-fill" style="width:${width}%"></div>
          </div>
          <div class="item-top muted">
            <span>รายรับ ${formatCurrency(item.income)}</span>
            <span>ออม ${formatCurrency(item.saving)}</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderExpenseBreakdown(month) {
  const rows = state.transactions.filter((item) => item.type === "expense" && monthKey(item.date) === month);
  if (!rows.length) {
    elements.expenseBreakdown.innerHTML = emptyState("ยังไม่มีรายจ่ายในเดือนนี้");
    return;
  }

  const grouped = groupSum(rows, "category");
  const sorted = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  const maxValue = sorted[0][1];

  elements.expenseBreakdown.innerHTML = sorted
    .map(([category, amount]) => {
      const width = (amount / maxValue) * 100;
      return `
        <div class="stack-item">
          <div class="item-top">
            <strong>${category}</strong>
            <span>${formatCurrency(amount)}</span>
          </div>
          <div class="breakdown-bar">
            <div class="breakdown-fill" style="width:${width}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderMonthHighlights(month) {
  const rows = state.transactions.filter((item) => monthKey(item.date) === month);
  if (!rows.length) {
    elements.monthHighlights.innerHTML = emptyState("ยังไม่มีรายการเด่น");
    return;
  }

  const biggestIncome = [...rows].filter((item) => item.type === "income").sort((a, b) => b.amount - a.amount)[0];
  const biggestExpense = [...rows].filter((item) => item.type === "expense").sort((a, b) => b.amount - a.amount)[0];
  const biggestSaving = [...rows].filter((item) => item.type === "saving").sort((a, b) => b.amount - a.amount)[0];

  const items = [
    biggestIncome && stackHighlight("รายรับสูงสุด", biggestIncome.title, biggestIncome.amount),
    biggestExpense && stackHighlight("รายจ่ายสูงสุด", biggestExpense.title, biggestExpense.amount),
    biggestSaving && stackHighlight("ออมสูงสุด", biggestSaving.title, biggestSaving.amount)
  ].filter(Boolean);

  elements.monthHighlights.innerHTML = items.join("");
}

function renderObligations(planSummary, debtSummary) {
  const items = [
    `
      <div class="stack-item">
        <div class="item-top">
          <strong>แผนผ่อนที่ยังไม่จบ</strong>
          <span>${planSummary.activePlans} รายการ</span>
        </div>
        <p>ยอดผ่อนที่เหลืออยู่ ${formatCurrency(planSummary.remainingAmount)}</p>
      </div>
    `,
    `
      <div class="stack-item">
        <div class="item-top">
          <strong>ยอดยืมสะสม</strong>
          <span>${formatCurrency(debtSummary.borrowed)}</span>
        </div>
        <p>คืนแล้ว ${formatCurrency(debtSummary.repaid)} และยังเหลือ ${formatCurrency(debtSummary.outstanding)}</p>
      </div>
    `
  ];

  elements.obligationCards.innerHTML = items.join("");
}

function renderInstallmentDonut(planSummary) {
  const total = planSummary.paidAmount + planSummary.remainingAmount;
  const paidPercent = total ? (planSummary.paidAmount / total) * 100 : 0;

  if (!total) {
    elements.installmentDonut.style.background = "rgba(29, 27, 24, 0.08)";
    elements.installmentDonut.innerHTML = `<div class="donut-hole"><strong>0%</strong><span>ยังไม่มีแผน</span></div>`;
    elements.installmentDonutLegend.innerHTML = emptyState("ยังไม่มีข้อมูลผ่อนสำหรับสร้างกราฟ");
    return;
  }

  elements.installmentDonut.style.background = `conic-gradient(
    var(--teal) 0 ${paidPercent}%,
    #d9986b ${paidPercent}% 100%
  )`;

  elements.installmentDonut.innerHTML = `
    <div class="donut-hole">
      <strong>${Math.round(paidPercent)}%</strong>
      <span>จ่ายแล้ว</span>
    </div>
  `;

  elements.installmentDonutLegend.innerHTML = `
    <div class="legend-block">
      <span class="legend-paid">จ่ายแล้ว ${formatCurrency(planSummary.paidAmount)}</span>
      <p>${planSummary.activePlans} แผนที่ยังผ่อนอยู่</p>
    </div>
    <div class="legend-block">
      <span class="legend-remaining">คงเหลือ ${formatCurrency(planSummary.remainingAmount)}</span>
      <p>เทียบกับยอดผ่อนรวม ${formatCurrency(total)}</p>
    </div>
  `;
}

function renderTransactions() {
  const months = getTransactionMonths();
  hydrateMonthSelect(elements.transactionMonthFilter, months, viewState.transactionMonth, true);
  elements.transactionTypeFilter.value = viewState.transactionType;

  const filtered = [...state.transactions]
    .filter((item) => viewState.transactionMonth === "all" || monthKey(item.date) === viewState.transactionMonth)
    .filter((item) => viewState.transactionType === "all" || item.type === viewState.transactionType)
    .sort(sortDescByDate);

  elements.transactionRows.innerHTML = filtered.length
    ? filtered
        .map(
          (item) => `
            <tr>
              <td>${formatDate(item.date)}</td>
              <td>${item.title}</td>
              <td>${item.category}</td>
              <td>${typeTag(item.type)}</td>
              <td>${item.account || "-"}</td>
              <td class="right">${formatCurrency(item.amount)}</td>
              <td class="right">
                <button class="mini-button" type="button" data-action="delete-transaction" data-id="${item.id}">ลบ</button>
              </td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="7">${emptyState("ยังไม่มีธุรกรรมตามตัวกรองนี้")}</td></tr>`;
}

function renderMonthly() {
  const monthly = getMonthlyRollups();
  const months = monthly.map((item) => item.month);
  hydrateMonthSelect(elements.monthlyFocusFilter, months, viewState.monthlyFocus, false, true);

  const focusMonth = viewState.monthlyFocus === "latest" ? monthly[0]?.month : viewState.monthlyFocus;
  const focus = monthly.find((item) => item.month === focusMonth);

  elements.monthlyFocusCards.innerHTML = focus
    ? [
        summaryCard("รายรับ", focus.income, "accent"),
        summaryCard("รายจ่าย", focus.expense, "rose"),
        summaryCard("ออม / ลงทุน", focus.saving, ""),
        summaryCard("คงเหลือ", focus.balance, "teal")
      ].join("")
    : emptyState("ยังไม่มีข้อมูลรายเดือน");

  elements.monthlyRows.innerHTML = monthly.length
    ? monthly
        .map(
          (item) => `
            <tr>
              <td>${formatMonth(item.month)}</td>
              <td class="right">${formatCurrency(item.income)}</td>
              <td class="right">${formatCurrency(item.expense)}</td>
              <td class="right">${formatCurrency(item.saving)}</td>
              <td class="right">${formatCurrency(item.balance)}</td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="5">${emptyState("ยังไม่มีข้อมูลสรุปรายเดือน")}</td></tr>`;
}

function renderInstallments() {
  const summary = getInstallmentSummary();
  const plans = state.installmentPlans.map(normalizeInstallmentPlan);

  if (!plans.length) {
    elements.installmentCards.innerHTML = emptyState("ยังไม่มีแผนผ่อน");
    return;
  }

  elements.installmentCards.innerHTML = `
    <div class="summary-grid compact">
      ${summaryCard("จำนวนแผนทั้งหมด", plans.length, "", "count")}
      ${summaryCard("แผนที่ยัง active", summary.activePlans, "accent", "count")}
      ${summaryCard("จ่ายไปแล้ว", summary.paidAmount, "teal")}
      ${summaryCard("ยอดคงเหลือ", summary.remainingAmount, "rose")}
    </div>
    <div class="installment-chart-panel">
      <div class="item-top">
        <strong>กราฟสถานะการผ่อน</strong>
        <span class="muted">จ่ายแล้วเทียบกับยอดคงเหลือ</span>
      </div>
      <div class="installment-chart-list">
        ${plans
          .sort((a, b) => getPlanTotalAmount(b) - getPlanTotalAmount(a))
          .map((plan) => {
            const totalAmount = getPlanTotalAmount(plan);
            const paidAmount = plan.installmentAmount * plan.paidInstallments;
            const remainingAmount = Math.max(totalAmount - paidAmount, 0);
            const paidPercent = totalAmount ? (paidAmount / totalAmount) * 100 : 0;
            const remainingPercent = 100 - paidPercent;

            return `
              <div class="installment-chart-row">
                <div class="installment-chart-head">
                  <div>
                    <strong>${plan.name}</strong>
                    <p>${plan.paidInstallments}/${plan.totalInstallments} งวด</p>
                  </div>
                  <span>${formatCurrency(totalAmount)}</span>
                </div>
                <div class="installment-stacked-bar" aria-label="${plan.name}">
                  <div class="installment-stacked-paid" style="width:${paidPercent}%"></div>
                  <div class="installment-stacked-remaining" style="width:${remainingPercent}%"></div>
                </div>
                <div class="installment-chart-legend">
                  <span class="legend-paid">จ่ายแล้ว ${formatCurrency(paidAmount)}</span>
                  <span class="legend-remaining">คงเหลือ ${formatCurrency(remainingAmount)}</span>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
    ${plans
      .sort((a, b) => a.name.localeCompare(b.name, "th"))
      .map((plan) => {
        const progress = plan.totalInstallments ? (plan.paidInstallments / plan.totalInstallments) * 100 : 0;
        const remainingInstallments = Math.max(plan.totalInstallments - plan.paidInstallments, 0);
        const statusText = remainingInstallments === 0 ? "ปิดยอดแล้ว" : `เหลือ ${remainingInstallments} งวด`;

        return `
          <div class="installment-card">
            <div class="item-top">
              <div>
                <strong>${plan.name}</strong>
                <p>${statusText}</p>
              </div>
              <span>${plan.paidInstallments}/${plan.totalInstallments} งวด</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${progress}%"></div>
            </div>
            <div class="item-top muted">
              <span>ค่างวด ${formatCurrency(plan.installmentAmount)}</span>
              <span>เริ่ม ${formatMonthSafe(plan.startMonth)}</span>
            </div>
            <div class="item-top">
              <button class="mini-button" type="button" data-action="delete-plan" data-id="${plan.id}">ลบ</button>
              ${
                remainingInstallments > 0
                  ? `<button class="mini-button primary" type="button" data-action="pay-installment" data-id="${plan.id}">บันทึกจ่ายงวดถัดไป</button>`
                  : `<span class="tag tag-saving">ครบแล้ว</span>`
              }
            </div>
          </div>
        `;
      })
      .join("")}
  `;
}

function renderDebts() {
  elements.debtFilter.value = viewState.debtFilter;
  const summary = getDebtSummary();
  const filtered = [...state.debtLogs]
    .filter((item) => viewState.debtFilter === "all" || item.direction === viewState.debtFilter)
    .sort(sortDescByDate);

  elements.debtCards.innerHTML = [
    summaryCard("ยืมทั้งหมด", summary.borrowed, "accent"),
    summaryCard("คืนทั้งหมด", summary.repaid, "teal"),
    summaryCard("ยอดคงเหลือ", summary.outstanding, "rose")
  ].join("");

  elements.debtRows.innerHTML = filtered.length
    ? filtered
        .map(
          (item) => `
            <tr>
              <td>${formatDate(item.date)}</td>
              <td>${item.title}</td>
              <td>${item.direction === "borrow" ? typeTag("expense", "ยืม") : typeTag("saving", "คืน")}</td>
              <td>${item.counterparty || "-"}</td>
              <td class="right">${formatCurrency(item.amount)}</td>
              <td class="right">
                <button class="mini-button" type="button" data-action="delete-debt" data-id="${item.id}">ลบ</button>
              </td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="6">${emptyState("ยังไม่มีรายการหนี้ตามตัวกรองนี้")}</td></tr>`;
}

function getMonthlyRollups() {
  const grouped = new Map();

  state.transactions.forEach((item) => {
    const key = monthKey(item.date);
    if (!grouped.has(key)) {
      grouped.set(key, { month: key, income: 0, expense: 0, saving: 0, balance: 0 });
    }
    const row = grouped.get(key);
    row[item.type] += item.amount;
  });

  const result = [...grouped.values()].map((row) => ({
    ...row,
    balance: row.income - row.expense
  }));

  return result.sort((a, b) => b.month.localeCompare(a.month));
}

function getTransactionMonths() {
  return [...new Set(state.transactions.map((item) => monthKey(item.date)))].sort().reverse();
}

function getInstallmentSummary() {
  return state.installmentPlans.map(normalizeInstallmentPlan).reduce(
    (summary, plan) => {
      const paidAmount = plan.installmentAmount * plan.paidInstallments;
      const remainingAmount = plan.installmentAmount * Math.max(plan.totalInstallments - plan.paidInstallments, 0);
      summary.paidAmount += paidAmount;
      summary.remainingAmount += remainingAmount;
      if (plan.paidInstallments < plan.totalInstallments) {
        summary.activePlans += 1;
      }
      return summary;
    },
    { paidAmount: 0, remainingAmount: 0, activePlans: 0 }
  );
}

function getPlanTotalAmount(plan) {
  return plan.installmentAmount * plan.totalInstallments;
}

function normalizeInstallmentPlan(plan) {
  const totalInstallments = Math.max(1, Number(plan?.totalInstallments) || 1);
  const paidInstallments = clampNumber(Number(plan?.paidInstallments) || 0, 0, totalInstallments);

  return {
    id: plan?.id || uid("plan"),
    name: String(plan?.name || "").trim() || "แผนผ่อนใหม่",
    totalInstallments,
    paidInstallments,
    installmentAmount: Math.max(0, parseDecimal(plan?.installmentAmount)),
    startMonth: normalizeMonthValue(plan?.startMonth)
  };
}

function getDebtSummary() {
  return state.debtLogs.reduce(
    (summary, item) => {
      if (item.direction === "borrow") {
        summary.borrowed += item.amount;
      } else {
        summary.repaid += item.amount;
      }
      summary.outstanding = summary.borrowed - summary.repaid;
      return summary;
    },
    { borrowed: 0, repaid: 0, outstanding: 0 }
  );
}

function hydrateMonthSelect(select, months, currentValue, allowAll, includeLatestLabel = false) {
  const options = [];
  if (includeLatestLabel) {
    options.push(`<option value="latest">เดือนล่าสุด</option>`);
  }
  if (allowAll) {
    options.push(`<option value="all">ทุกเดือน</option>`);
  }

  options.push(
    ...months.map((month) => `<option value="${month}">${formatMonth(month)}</option>`)
  );

  select.innerHTML = options.join("");

  if (includeLatestLabel && currentValue === "latest") {
    select.value = "latest";
    return;
  }

  if (months.includes(currentValue) || currentValue === "all") {
    select.value = currentValue;
    return;
  }

  select.value = includeLatestLabel ? "latest" : allowAll ? "all" : months[0] || "";
  if (select === elements.transactionMonthFilter) {
    viewState.transactionMonth = select.value;
  }
  if (select === elements.monthlyFocusFilter) {
    viewState.monthlyFocus = select.value;
  }
}

function summaryCard(label, value, tone, format = "currency") {
  const isNumber = typeof value === "number";
  return `
    <div class="summary-card ${tone}">
      <p>${label}</p>
      <strong>${isNumber ? (format === "count" ? formatInteger(value) : formatCurrency(value)) : value}</strong>
    </div>
  `;
}

function stackHighlight(label, title, amount) {
  return `
    <div class="stack-item">
      <div class="item-top">
        <strong>${label}</strong>
        <span>${formatCurrency(amount)}</span>
      </div>
      <p>${title}</p>
    </div>
  `;
}

function typeTag(type, labelOverride = "") {
  const map = {
    income: { className: "tag-income", label: labelOverride || "รายรับ" },
    expense: { className: "tag-expense", label: labelOverride || "รายจ่าย" },
    saving: { className: "tag-saving", label: labelOverride || "ออม" }
  };
  const item = map[type];
  return `<span class="tag ${item.className}">${item.label}</span>`;
}

function groupSum(rows, key) {
  return rows.reduce((accumulator, item) => {
    accumulator[item[key]] = (accumulator[item[key]] || 0) + item.amount;
    return accumulator;
  }, {});
}

function sumBy(rows, key) {
  return rows.reduce((total, row) => total + row[key], 0);
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : cloneSeed();
  } catch (error) {
    return cloneSeed();
  }
}

function persistState(options = {}) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (options.autoSync === false) {
    return;
  }
  scheduleAutoSync();
}

function loadSyncSettings() {
  try {
    const raw = window.localStorage.getItem(SYNC_SETTINGS_KEY);
    if (!raw) {
      return { clientId: "", spreadsheetRef: "", autoSync: false };
    }
    const parsed = JSON.parse(raw);
    return {
      clientId: parsed.clientId || "",
      spreadsheetRef: parsed.spreadsheetRef || "",
      autoSync: Boolean(parsed.autoSync)
    };
  } catch (error) {
    return { clientId: "", spreadsheetRef: "", autoSync: false };
  }
}

function saveSyncSettings() {
  window.localStorage.setItem(SYNC_SETTINGS_KEY, JSON.stringify(syncSettings));
}

function scheduleAutoSync() {
  if (!syncSettings.clientId || !syncSettings.spreadsheetRef || !syncSettings.autoSync) {
    return;
  }

  if (!oauthState.accessToken) {
    setSyncMeta("Auto-sync รอให้เชื่อม Google ก่อน", "idle");
    renderSyncPanel();
    return;
  }

  window.clearTimeout(autoSyncTimer);
  autoSyncTimer = window.setTimeout(() => {
    pushStateToGoogleSheets({ silent: true });
  }, 600);
}

function normalizeStatePayload(payload) {
  return {
    transactions: Array.isArray(payload.transactions) ? payload.transactions : [],
    installmentPlans: Array.isArray(payload.installmentPlans) ? payload.installmentPlans : [],
    debtLogs: Array.isArray(payload.debtLogs) ? payload.debtLogs : []
  };
}

function setSyncMeta(status, tone = "idle") {
  syncMeta.status = status;
  syncMeta.tone = tone;
}

async function authorizeGoogle() {
  try {
    setSyncMeta("กำลังเชื่อม Google OAuth...", "busy");
    renderSyncPanel();
    await requestGoogleAccessToken(oauthState.accessToken ? "" : "consent");
    setSyncMeta("เชื่อม Google สำเร็จ", "ok");
  } catch (error) {
    setSyncMeta(`เชื่อม Google ไม่สำเร็จ: ${error.message}`, "error");
  }
  renderSyncPanel();
}

function disconnectGoogle() {
  if (oauthState.accessToken && window.google?.accounts?.oauth2) {
    window.google.accounts.oauth2.revoke(oauthState.accessToken, () => {});
  }
  oauthState.accessToken = "";
  setSyncMeta("ตัดการเชื่อมต่อ Google แล้ว", "idle");
  renderSyncPanel();
}

async function pullStateFromGoogleSheets() {
  try {
    const spreadsheetId = getSpreadsheetIdOrThrow();
    setSyncMeta("กำลังดึงข้อมูลจาก Google Sheets API...", "busy");
    renderSyncPanel();

    await ensureAuthorized();
    await ensureSheetsStructure(spreadsheetId);

    const ranges = [
      `${SHEETS_SYNC_LAYOUT.transactions.title}!A:G`,
      `${SHEETS_SYNC_LAYOUT.installmentPlans.title}!A:F`,
      `${SHEETS_SYNC_LAYOUT.debtLogs.title}!A:F`,
      `${SHEETS_SYNC_LAYOUT.meta.title}!A:B`
    ];

    const params = new URLSearchParams();
    ranges.forEach((range) => params.append("ranges", range));
    params.set("majorDimension", "ROWS");

    const payload = await googleApiFetchJson(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchGet?${params.toString()}`
    );

    const nextState = normalizeStatePayload({
      transactions: parseValueRangeRows(payload.valueRanges, SHEETS_SYNC_LAYOUT.transactions),
      installmentPlans: parseValueRangeRows(payload.valueRanges, SHEETS_SYNC_LAYOUT.installmentPlans),
      debtLogs: parseValueRangeRows(payload.valueRanges, SHEETS_SYNC_LAYOUT.debtLogs)
    });

    const metaRows = parseValueRangeRows(payload.valueRanges, SHEETS_SYNC_LAYOUT.meta);
    const updatedAt = metaRows.find((row) => row.key === "updatedAt")?.value;

    state = nextState;
    persistState({ autoSync: false });
    renderApp();
    setSyncMeta(`ดึงข้อมูลสำเร็จ${updatedAt ? ` • ${formatDateTime(updatedAt)}` : ""}`, "ok");
  } catch (error) {
    setSyncMeta(`ดึงข้อมูลไม่สำเร็จ: ${error.message}`, "error");
    renderSyncPanel();
  }
}

async function pushStateToGoogleSheets(options = {}) {
  try {
    const spreadsheetId = getSpreadsheetIdOrThrow();
    if (!options.silent) {
      setSyncMeta("กำลังบันทึกขึ้น Google Sheets API...", "busy");
      renderSyncPanel();
    }

    await ensureAuthorized();
    await ensureSheetsStructure(spreadsheetId);

    const clearRanges = [
      `${SHEETS_SYNC_LAYOUT.transactions.title}!A:Z`,
      `${SHEETS_SYNC_LAYOUT.installmentPlans.title}!A:Z`,
      `${SHEETS_SYNC_LAYOUT.debtLogs.title}!A:Z`,
      `${SHEETS_SYNC_LAYOUT.meta.title}!A:B`
    ];

    await googleApiFetchJson(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchClear`,
      {
        method: "POST",
        body: JSON.stringify({ ranges: clearRanges })
      }
    );

    const updatedAt = new Date().toISOString();
    const data = [
      buildBatchValueRange(SHEETS_SYNC_LAYOUT.transactions, state.transactions),
      buildBatchValueRange(SHEETS_SYNC_LAYOUT.installmentPlans, state.installmentPlans),
      buildBatchValueRange(SHEETS_SYNC_LAYOUT.debtLogs, state.debtLogs),
      buildBatchValueRange(SHEETS_SYNC_LAYOUT.meta, [{ key: "updatedAt", value: updatedAt }])
    ];

    await googleApiFetchJson(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`,
      {
        method: "POST",
        body: JSON.stringify({
          valueInputOption: "RAW",
          data
        })
      }
    );

    setSyncMeta(`บันทึกขึ้น Sheets สำเร็จ • ${formatDateTime(updatedAt)}`, "ok");
  } catch (error) {
    setSyncMeta(`บันทึกไม่สำเร็จ: ${error.message}`, "error");
  }

  renderSyncPanel();
}

async function ensureAuthorized() {
  if (oauthState.accessToken) {
    return oauthState.accessToken;
  }
  return requestGoogleAccessToken("consent");
}

async function requestGoogleAccessToken(prompt = "consent") {
  ensureSyncConfig();
  await ensureGoogleIdentityReady();

  if (!oauthState.tokenClient) {
    oauthState.tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: syncSettings.clientId,
      scope: GOOGLE_SHEETS_SCOPE,
      callback: () => {}
    });
  }

  return new Promise((resolve, reject) => {
    oauthState.tokenClient.callback = (response) => {
      if (response.error) {
        reject(new Error(response.error));
        return;
      }
      oauthState.accessToken = response.access_token;
      resolve(response.access_token);
    };
    oauthState.tokenClient.requestAccessToken({ prompt });
  });
}

async function ensureGoogleIdentityReady() {
  if (window.google?.accounts?.oauth2) {
    return;
  }

  await waitFor(() => window.google?.accounts?.oauth2, 8000);
}

async function ensureSheetsStructure(spreadsheetId) {
  const metadata = await googleApiFetchJson(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties(sheetId,title,hidden)`
  );
  const existingSheets = metadata.sheets || [];
  const requests = [];

  Object.values(SHEETS_SYNC_LAYOUT).forEach((layout) => {
    const existing = existingSheets.find((sheet) => sheet.properties?.title === layout.title);
    if (!existing) {
      requests.push({
        addSheet: {
          properties: {
            title: layout.title,
            hidden: true
          }
        }
      });
      return;
    }

    if (!existing.properties.hidden) {
      requests.push({
        updateSheetProperties: {
          properties: {
            sheetId: existing.properties.sheetId,
            hidden: true
          },
          fields: "hidden"
        }
      });
    }
  });

  if (!requests.length) {
    return;
  }

  await googleApiFetchJson(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
    {
      method: "POST",
      body: JSON.stringify({ requests })
    }
  );
}

async function googleApiFetchJson(url, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${oauthState.accessToken}`);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body
  });

  const text = await response.text();
  let payload = {};
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch (error) {
      throw new Error("Google Sheets API ตอบกลับไม่ใช่ JSON");
    }
  }

  if (!response.ok) {
    throw new Error(payload.error?.message || `HTTP ${response.status}`);
  }

  return payload;
}

function buildBatchValueRange(layout, records) {
  const rows = records.map((record) =>
    layout.headers.map((header) => (record[header] === undefined || record[header] === null ? "" : record[header]))
  );

  return {
    range: `${layout.title}!A1`,
    majorDimension: "ROWS",
    values: [layout.headers, ...rows]
  };
}

function parseValueRangeRows(valueRanges, layout) {
  const range = (valueRanges || []).find((item) => item.range.startsWith(layout.title));
  const rows = range?.values || [];
  const bodyRows = rows.slice(1);

  return bodyRows
    .filter((row) => row.some((cell) => cell !== "" && cell !== null && cell !== undefined))
    .map((row) => {
      return layout.headers.reduce((record, header, index) => {
        record[header] = normalizeSheetCellValue(header, row[index]);
        return record;
      }, {});
    });
}

function normalizeSheetCellValue(header, value) {
  if (["amount", "installmentAmount"].includes(header)) {
    return parseDecimal(value);
  }
  if (["totalInstallments", "paidInstallments"].includes(header)) {
    return Number(value || 0);
  }
  return value ?? "";
}

function ensureSyncConfig() {
  if (!syncSettings.clientId) {
    throw new Error("กรุณาใส่ OAuth Client ID ก่อน");
  }
  if (!syncSettings.spreadsheetRef) {
    throw new Error("กรุณาใส่ Spreadsheet URL/ID ก่อน");
  }
}

function getSpreadsheetIdOrThrow() {
  ensureSyncConfig();
  const ref = syncSettings.spreadsheetRef.trim();
  const match = ref.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const spreadsheetId = match ? match[1] : ref;

  if (!spreadsheetId) {
    throw new Error("หา Spreadsheet ID ไม่เจอ");
  }

  return spreadsheetId;
}

async function waitFor(predicate, timeoutMs) {
  const startedAt = Date.now();

  return new Promise((resolve, reject) => {
    const interval = window.setInterval(() => {
      const result = predicate();
      if (result) {
        window.clearInterval(interval);
        resolve(result);
        return;
      }

      if (Date.now() - startedAt > timeoutMs) {
        window.clearInterval(interval);
        reject(new Error("โหลด Google Identity Services ไม่สำเร็จ"));
      }
    }, 120);
  });
}

function exportState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "finance-app-backup.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

function cloneSeed() {
  return JSON.parse(JSON.stringify(seedState));
}

function uid(prefix) {
  if (window.crypto?.randomUUID) {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function monthKey(date) {
  return date.slice(0, 7);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 2
  }).format(value || 0);
}

function formatInteger(value) {
  return new Intl.NumberFormat("th-TH", {
    maximumFractionDigits: 0
  }).format(value || 0);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

function formatMonth(value) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("th-TH", {
    month: "long",
    year: "numeric"
  }).format(new Date(year, month - 1, 1));
}

function formatMonthSafe(value) {
  try {
    return formatMonth(normalizeMonthValue(value));
  } catch (error) {
    return "-";
  }
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function sortDescByDate(a, b) {
  return new Date(b.date) - new Date(a.date);
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function currentMonthISO() {
  return new Date().toISOString().slice(0, 7);
}

function parseDecimal(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  const rawValue = String(value ?? "").trim();
  if (!rawValue) {
    return 0;
  }

  const compactValue = rawValue.replace(/\s+/g, "");
  const lastCommaIndex = compactValue.lastIndexOf(",");
  const lastDotIndex = compactValue.lastIndexOf(".");
  const separatorIndex = Math.max(lastCommaIndex, lastDotIndex);

  if (separatorIndex === -1) {
    const integerOnly = compactValue.replace(/[^\d-]/g, "");
    const parsedInteger = Number(integerOnly);
    return Number.isFinite(parsedInteger) ? parsedInteger : 0;
  }

  const integerPart = compactValue.slice(0, separatorIndex).replace(/[^\d-]/g, "");
  const decimalPart = compactValue.slice(separatorIndex + 1).replace(/[^\d]/g, "");
  const normalizedValue = `${integerPart || "0"}.${decimalPart}`;
  const parsedValue = Number(normalizedValue);

  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function normalizeMonthValue(value) {
  if (typeof value === "string" && /^\d{4}-\d{2}$/.test(value)) {
    return value;
  }
  return currentMonthISO();
}

function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function emptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}
