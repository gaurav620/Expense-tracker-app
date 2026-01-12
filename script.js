// Expense Tracker JavaScript

// Get DOM elements
const expenseForm = document.getElementById('expense-form');
const expenseAmount = document.getElementById('expense-amount');
const expenseDescription = document.getElementById('expense-description');
const expenseCategory = document.getElementById('expense-category');
const expenseList = document.getElementById('expense-list');
const addExpenseBtn = document.getElementById('add-expense-btn');

// Variable to track if we're editing an expense
let editingIndex = null;

// Initialize expenses array from local storage
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Display expenses on page load
document.addEventListener('DOMContentLoaded', function() {
    displayExpenses();
});

// Form submit event listener
expenseForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const amount = expenseAmount.value;
    const description = expenseDescription.value;
    const category = expenseCategory.value;
    
    if (amount && description && category) {
        if (editingIndex !== null) {
            // Update existing expense
            expenses[editingIndex] = {
                amount: amount,
                description: description,
                category: category
            };
            editingIndex = null;
            addExpenseBtn.textContent = 'Add Expense';
        } else {
            // Add new expense
            const expense = {
                amount: amount,
                description: description,
                category: category
            };
            expenses.push(expense);
        }
        
        // Save to local storage
        saveToLocalStorage();
        
        // Display expenses
        displayExpenses();
        
        // Clear the form
        clearForm();
    }
});

// Function to display expenses
function displayExpenses() {
    expenseList.innerHTML = '';
    
    if (expenses.length === 0) {
        expenseList.innerHTML = '<li class="list-group-item empty-message">No expenses added yet.</li>';
        return;
    }
    
    expenses.forEach(function(expense, index) {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item';
        
        listItem.innerHTML = `
            <span class="expense-info">${expense.amount} - ${expense.category} - ${expense.description}</span>
            <div class="expense-actions">
                <button class="btn btn-danger btn-sm" onclick="deleteExpense(${index})">Delete Expense</button>
                <button class="btn btn-secondary btn-sm" onclick="editExpense(${index})">Edit Expense</button>
            </div>
        `;
        
        expenseList.appendChild(listItem);
    });
}

// Function to delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    saveToLocalStorage();
    displayExpenses();
}

// Function to edit expense
function editExpense(index) {
    const expense = expenses[index];
    
    expenseAmount.value = expense.amount;
    expenseDescription.value = expense.description;
    expenseCategory.value = expense.category;
    
    editingIndex = index;
    addExpenseBtn.textContent = 'Update Expense';
    
    // Scroll to form
    expenseForm.scrollIntoView({ behavior: 'smooth' });
}

// Function to save expenses to local storage
function saveToLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Function to clear the form
function clearForm() {
    expenseAmount.value = '';
    expenseDescription.value = '';
    expenseCategory.value = '';
}
