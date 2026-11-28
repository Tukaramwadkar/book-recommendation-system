const API_URL = "http://localhost:8080/api";
const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

const booksList = document.getElementById("manageBooksList");
const message = document.getElementById("manageBooksMessage");

// Check Admin access
if (!token || role !== "ADMIN") {
    window.location.href = "login.html";
}

// Load all books
async function loadBooks() {

    try {

        const response = await fetch(`${API_URL}/books`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load books");
        }

        const books = await response.json();

        booksList.innerHTML = "";

        if (books.length === 0) {
            booksList.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No books available.
                    </td>
                </tr>
            `;
            return;
        }

        books.forEach(book => {

            const row = document.createElement("tr");

            const values = [
                book.bookId,
                book.title,
                book.author,
                book.category,
                `₹${book.price}`,
                book.rating
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            actionCell.innerHTML = `
    <button class="btn btn-sm btn-primary edit-btn me-2">
        Edit
    </button>

    <button class="btn btn-sm btn-danger delete-btn">
        Delete
    </button>
`;

actionCell.querySelector(".edit-btn")
    .addEventListener("click", () => editBook(book.bookId));
            actionCell.querySelector(".delete-btn")
                .addEventListener("click", () => deleteBook(book.bookId));

            row.appendChild(actionCell);
            booksList.appendChild(row);

        });

    } catch (error) {

        console.error(error);
        message.textContent = "Unable to load books!";
        message.className = "text-danger";

    }
}

// Delete book
async function deleteBook(bookId) {

    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/books/${bookId}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.ok) {

            message.textContent = "Book deleted successfully!";
            message.className = "text-success";

            loadBooks();

        } else {

            message.textContent = "Unable to delete book!";
            message.className = "text-danger";

        }

    } catch (error) {

        console.error(error);
        message.textContent = "Server connection failed!";
        message.className = "text-danger";

    }
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "login.html";

});

// Start
loadBooks();
// Edit Book
// Edit Book - Open Modal
async function editBook(bookId) {

    try {

        const response = await fetch(`${API_URL}/books/${bookId}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to fetch book details");
        }

        const book = await response.json();

        document.getElementById("editBookId").value = book.bookId;
        document.getElementById("editTitle").value = book.title;
        document.getElementById("editAuthor").value = book.author;
        document.getElementById("editCategory").value = book.category;
        document.getElementById("editDescription").value = book.description;
        document.getElementById("editPrice").value = book.price;
        document.getElementById("editRating").value = book.rating;

        const modal = new bootstrap.Modal(
            document.getElementById("editBookModal")
        );

        modal.show();

    } catch (error) {

        console.error(error);
        message.textContent = "Unable to load book details!";
        message.className = "text-danger";

    }
}
// Update Book Form
document.getElementById("editBookForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const bookId = document.getElementById("editBookId").value;

        const updatedBook = {
            title: document.getElementById("editTitle").value.trim(),
            author: document.getElementById("editAuthor").value.trim(),
            category: document.getElementById("editCategory").value.trim(),
            description: document.getElementById("editDescription").value.trim(),
            price: parseFloat(document.getElementById("editPrice").value),
            rating: parseFloat(document.getElementById("editRating").value)
        };

        try {

            const response = await fetch(`${API_URL}/books/${bookId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(updatedBook)
            });

            if (!response.ok) {
                throw new Error("Book update failed");
            }

            bootstrap.Modal.getInstance(
                document.getElementById("editBookModal")
            ).hide();

            message.textContent = "Book updated successfully!";
            message.className = "text-success";

            loadBooks();

        } catch (error) {

            console.error(error);
            message.textContent = "Unable to update book!";
            message.className = "text-danger";

        }
    });