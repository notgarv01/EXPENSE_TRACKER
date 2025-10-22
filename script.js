document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expenseNameInput = document.getElementById("expense-name");
    const expenseAmountInput = document.getElementById("expense-amount");
    const expenseList = document.getElementById("expense-list");
    const totalAmountDisplay = document.getElementById("total-amount");

    let expenses = [];

    expenseForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = expenseNameInput.value.trim();
        const amount = expenseAmountInput.value.trim();

        if (name !== "" && !isNaN(amount) && amount > 0) {
            const newExpense = {
                id: Date.now(),
                name: name,
                amount: Number(amount)
            };
            expenses.push(newExpense);
            saveExpensesToLocal();
            renderExpenses();

            expenseNameInput.value = "";
            expenseAmountInput.value = "";
        }
    });

    function saveExpensesToLocal() {
        localStorage.setItem("expenses", JSON.stringify(expenses));
    }

    function calculateTotal() {
        let total = 0;
        expenses.forEach(exp => total += Number(exp.amount));
        totalAmountDisplay.textContent = total.toFixed(2);
        return total;
    }

    function renderExpenses() {
        expenseList.innerHTML = "";
        if (expenses.length === 0) {
            expenseList.innerHTML = `<li id="empty-cart">No expenses yet.</li>`;
        } else {
            expenses.forEach(exp => {
                const li = document.createElement("li");
                li.classList.add("expense");
                li.innerHTML = `
                    <span>${exp.name} - $${exp.amount.toFixed(2)}</span>
                    <button onclick="deleteExpense(${exp.id})">Delete</button>
                `;
                expenseList.appendChild(li);
            });
        }
        calculateTotal();
    }

    // Delete expense
    window.deleteExpense = function(id) {
        expenses = expenses.filter(exp => exp.id !== id);
        saveExpensesToLocal();
        renderExpenses();
    };
});
// /* Remove spinner arrows in Chrome, Edge, Safari */
// #expense-amount::-webkit-outer-spin-button,
// #expense-amount::-webkit-inner-spin-button {
//     -webkit-appearance: none;
//     margin: 0;
// }

// /* Remove spinner arrows in Firefox */
// #expense-amount[type=number] {
//     -moz-appearance: textfield;
// }
