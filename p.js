
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("expense-form");
    const expenseInput = document.getElementById("expense");
    const amountInput = document.getElementById("amount");
    const categoryInput = document.getElementById("category");
    const expenseList = document.getElementById("expense-list");
    const totalDisplay = document.getElementById("total");
    const message = document.getElementById("message");

    // Store expenses in an array
    let expenses = [];

    // Add a new expense
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = expenseInput.value.trim();
        const amount = Number(amountInput.value);
        const category = categoryInput.value;

        if (name === "" || amount <= 0 || !category) {
            message.textContent = "Please enter valid expense information.";
            return;
        }

        const newExpense = {
            name: name,
            amount: amount,
            category: category
        };

        expenses.push(newExpense);

        displayExpenses();

        form.reset();
        message.textContent = "Expense added successfully!";
    });

    // Display expenses on the page
    function displayExpenses() {
        expenseList.innerHTML = "";

        let total = 0;

        expenses.forEach(function (expense, index) {
            total += expense.amount;

            const item = document.createElement("li");

            const details = document.createElement("span");
            details.textContent = expense.name + " - " +
                expense.category + " - $" + expense.amount.toFixed(2);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {
                expenses.splice(index, 1);
                displayExpenses();
                message.textContent = "Expense deleted.";
            });

            item.appendChild(details);
            item.appendChild(deleteButton);
            expenseList.appendChild(item);
        });

        totalDisplay.textContent = "$" + total.toFixed(2);
    }

});


