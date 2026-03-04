// ---------- AUTO REDIRECT IF ALREADY LOGGED IN ----------
if (window.location.pathname.includes("index.html")) {
    let currentUser = localStorage.getItem("loggedInUser");
    if (currentUser) {
        window.location.href = "dashboard.html";
    }
}

// ---------- SIGNUP ----------
function signup() {

    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("studentHubUsers")) || [];

    // Prevent duplicate email
    let userExists = users.find(user => user.email === email);

    if (userExists) {
        alert("User already exists!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("studentHubUsers", JSON.stringify(users));

    // Create empty data for that user
    let allData = JSON.parse(localStorage.getItem("studentHubData")) || {};

    allData[email] = {
        expenses: []
    };

    localStorage.setItem("studentHubData", JSON.stringify(allData));

    alert("Signup successful!");
    localStorage.setItem("loggedInUser", email);

    window.location.href = "dashboard.html";
}

// ---------- LOGIN ----------
function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("studentHubUsers")) || [];

    let validUser = users.find(user => user.email === email && user.password === password);

    if (!validUser) {
        alert("Invalid email or password!");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    alert("Login successful!");

    window.location.href = "dashboard.html";
}

// ---------- LOGOUT ----------
function logout() {
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    window.location.href = "index.html";
}

// ---------- ADD EXPENSE ----------
function addExpense() {

    let title = document.getElementById("expenseTitle").value;
    let amount = document.getElementById("expenseAmount").value;

    if (!title || !amount) {
        alert("Fill all fields!");
        return;
    }

    let currentUser = localStorage.getItem("loggedInUser");

    let allData = JSON.parse(localStorage.getItem("studentHubData"));

    allData[currentUser].expenses.push({ title, amount });

    localStorage.setItem("studentHubData", JSON.stringify(allData));

    document.getElementById("expenseTitle").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
}

// ---------- DISPLAY EXPENSES ----------
function displayExpenses() {

    if (!window.location.pathname.includes("dashboard.html")) return;

    let currentUser = localStorage.getItem("loggedInUser");

    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }

    let allData = JSON.parse(localStorage.getItem("studentHubData"));

    let userExpenses = allData[currentUser].expenses;

    let expenseList = document.getElementById("expenseList");
    expenseList.innerHTML = "";

    userExpenses.forEach(expense => {
        let li = document.createElement("li");
        li.textContent = expense.title + " - ₹" + expense.amount;
        expenseList.appendChild(li);
    });
}

// Load expenses when dashboard opens
displayExpenses();