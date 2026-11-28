
const API_URL = "http://localhost:8080/api";

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

// Check Admin Login
if (!token || role !== "ADMIN") {
    window.location.href = "login.html";
}

// Load Total Books
async function loadTotalBooks() {

    try {
        const response = await fetch(`${API_URL}/books`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {
            alert("Admin access required!");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load books");
        }

        const books = await response.json();

        document.getElementById("totalBooks").textContent = books.length;

    } catch (error) {
        console.error(error);
        document.getElementById("totalBooks").textContent = "Error";
    }
}

loadTotalBooks();

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "login.html";
});

// Manage Books Button
document.getElementById("manageBooksBtn").addEventListener("click", function () {
    window.location.href = "manage-books.html";
});

// Add Book Button
document.getElementById("addBookBtn").addEventListener("click", function () {
    window.location.href = "add-book.html";
});

// Manage Users Button
document.getElementById("manageUsersBtn").addEventListener("click", function () {
    window.location.href = "manage-users.html";
});
