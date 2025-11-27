// Fake backend using browser localStorage

export function getAccounts() {
  return JSON.parse(localStorage.getItem("accounts") || "[]");
}

export function saveAccounts(accounts) {
  localStorage.setItem("accounts", JSON.stringify(accounts));
}

export function addAccount(name, balance) {
  const accounts = getAccounts();
  const newAcc = { id: Date.now(), name, balance: Number(balance) };
  accounts.push(newAcc);
  saveAccounts(accounts);
}

export function updateAccount(id, data) {
  const accounts = getAccounts().map(acc =>
    acc.id === id ? { ...acc, ...data } : acc
  );
  saveAccounts(accounts);
}

export function deleteAccount(id) {
  const accounts = getAccounts().filter(acc => acc.id !== id);
  saveAccounts(accounts);
}

export function addTransaction(accountId, amount, type) {
  const accounts = getAccounts();
  const acc = accounts.find(a => a.id === accountId);

  if (!acc) return { error: "Account not found" };

  // Balance validation
  if (type === "debit" && acc.balance < amount) {
    return { error: "Insufficient balance" };
  }

  acc.balance += type === "credit" ? amount : -amount;
  saveAccounts(accounts);

  // store transaction history
  const hist = JSON.parse(localStorage.getItem("history") || "[]");
  hist.push({
    id: Date.now(),
    accountId,
    amount,
    type,
    time: new Date().toLocaleString(),
  });
  localStorage.setItem("history", JSON.stringify(hist));

  return { success: true };
}

export function getTransactions() {
  return JSON.parse(localStorage.getItem("history") || "[]");
}
