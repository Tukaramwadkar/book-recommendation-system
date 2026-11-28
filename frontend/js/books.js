
const API_URL = "http://localhost:8080/api/books";

const token = localStorage.getItem("token");

const bookList = document.getElementById("bookList");
const booksMessage = document.getElementById("booksMessage");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

let allBooks = [];

// Check login
if (!token) {
    window.location.href = "login.html";
}

// Load all books
async function loadBooks() {

    booksMessage.textContent = "Loading books...";

    try {

        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load books.");
        }

        allBooks = await response.json();

        displayBooks(allBooks);

    } catch (error) {

        console.error(error);
        booksMessage.textContent = error.message;

    }
}

// Display books
function displayBooks(books) {

    bookList.innerHTML = "";

    if (books.length === 0) {
        booksMessage.textContent = "No books found.";
        return;
    }

    booksMessage.textContent = `Showing ${books.length} books`;

    books.forEach(book => {

        const bookCard = document.createElement("div");

       bookCard.className = "col-md-6 col-lg-4";
bookCard.style.cursor = "pointer";

bookCard.addEventListener("click", function () {
    window.location.href = `book-details.html?id=${book.bookId}`;
});

        bookCard.innerHTML = `
            <div class="dynamic-book-card">

                <div class="dynamic-book-cover">
                    <span>${escapeHTML(book.title)}</span>
                </div>

                <div class="dynamic-book-info">

                    <h5>${escapeHTML(book.title)}</h5>

                    <p>By ${escapeHTML(book.author)}</p>

                    <p>${escapeHTML(book.description || "")}</p>

                    <span class="badge bg-light text-dark book-category">
                        ${escapeHTML(book.category)}
                    </span>

                    <div class="book-rating mt-3">
                        ⭐ ${book.rating ?? "Not rated"}
                    </div>

                    <div class="book-price">
                        ₹${book.price}
                    </div>

                </div>

            </div>
        `;

        bookList.appendChild(bookCard);

    });
}

// Prevent HTML injection
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });
}

// Search and category filter
function filterBooks() {

    const keyword = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value.toLowerCase();

    const filteredBooks = allBooks.filter(book => {

        const title = (book.title || "").toLowerCase();
        const author = (book.author || "").toLowerCase();
        const bookCategory = (book.category || "").toLowerCase();

        const matchesSearch =
            title.includes(keyword) || author.includes(keyword);

        const matchesCategory =
            category === "" || bookCategory === category;

        return matchesSearch && matchesCategory;

    });

    displayBooks(filteredBooks);
}

searchInput.addEventListener("input", filterBooks);

categoryFilter.addEventListener("change", filterBooks);

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});

// Start
loadBooks();