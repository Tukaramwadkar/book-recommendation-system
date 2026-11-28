const API_URL = "http://localhost:8080/api";
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const addBookForm = document.getElementById("addBookForm");

addBookForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const book = {
        title: document.getElementById("title").value.trim(),
        author: document.getElementById("author").value.trim(),
        category: document.getElementById("category").value,
        description: document.getElementById("description").value.trim(),
        price: parseFloat(document.getElementById("price").value),
        rating: parseFloat(document.getElementById("rating").value)
    };

    const message = document.getElementById("addBookMessage");

    try {

        const response = await fetch(`${API_URL}/books`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(book)
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Book added successfully!";
            message.className = "text-center mt-3 text-success";

            addBookForm.reset();

        } else if (response.status === 401 || response.status === 403) {
            message.textContent = "Admin access required!";
            message.className = "text-center mt-3 text-danger";
        } else {
            message.textContent = data.message || "Unable to add book.";
            message.className = "text-center mt-3 text-danger";
        }

    } catch (error) {
        console.error(error);
        message.textContent = "Unable to connect to server!";
        message.className = "text-center mt-3 text-danger";
    }

});