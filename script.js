const balance = document.getElementById("balance");
const incomeAmount = document.getElementById("income-amount");
const expenseAmount = document.getElementById("expense-amount");
const transactionList = document.getElementById("transaction-list");
const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", addTransaction);

function addTransaction(e) {
    e.preventDefault();
 
    const descriptionValue = description.value.trim();
    const amountValue = parseFloat(amount.value);

transactions.push({
    id:Date.now(),
    descriptionValue,
    amountValue
});

localStorage.setItem("transactions", JSON.stringify(transactions));

updateTransactionsList();
updateSummary();

form.reset();
}
function updateTransactionsList() {
    transactionList.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach((transaction) => {
        const transactionEl = createTransactionElement(transaction);
        transactionList.appendChild(transactionEl);
    })
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amountValue > 0 ? "income" : "expense");

    li.innerHTML = `
    <span>${transaction.descriptionValue}</span>
    <span>
    
    ${formatCurrency(transaction.amountValue)}
        <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">x</button>
    </span>
    
    `;

    return li;
}

function updateSummary() {

    //100, -50, 200, -200 => 0 + 100  + -50 + 200 + -200
    const theBalance = transactions.reduce((acc, transaction) => acc + transaction.amountValue, 0);

    const income = transactions
    .filter((transaction) => transaction.amountValue > 0)
    .reduce((acc, transaction) => acc + transaction.amountValue, 0);

    const expense = transactions
    .filter(transaction => transaction.amountValue < 0)
    .reduce((acc, transaction) => acc + transaction.amountValue, 0);

    balance.textContent = formatCurrency(theBalance);
    incomeAmount.textContent = formatCurrency(income);
    expenseAmount.textContent = formatCurrency(expense);
}

function formatCurrency(number) {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
    }).format(number);
}

function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    
    localStorage.setItem("transactions", JSON.stringify(transactions));
    
    
    updateTransactionsList();
    updateSummary();
}

updateTransactionsList();
updateSummary();

