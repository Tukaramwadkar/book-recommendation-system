
const API_URL = "http://localhost:8080/api/recommendations/me";

const token = localStorage.getItem("token");

const recommendationList =
    document.getElementById("recommendationList");

const recommendationMessage =
    document.getElementById("recommendationMessage");

// Check login
if (!token) {
    window.location.href = "login.html";
}

// Prevent HTML injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Load recommendations
async function loadRecommendations() {

    recommendationMessage.textContent =
        "Finding books for you...";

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
            throw new Error("Unable to load recommendations.");
        }

        const books = await response.json();

        displayRecommendations(books);

    } catch (error) {

        console.error(error);

        recommendationMessage.textContent = error.message;

    }
}

// Display recommended books
function displayRecommendations(books) {

    recommendationList.innerHTML = "";

    if (!books || books.length === 0) {

        recommendationMessage.textContent =
            "No recommendations available yet. Explore and review some books!";

        return;
    }

    recommendationMessage.textContent =
        `We found ${books.length} books for you!`;

    books.forEach(book => {

        const card = document.createElement("div");

        card.className = "col-md-6 col-lg-4";

        card.innerHTML = `
            <div class="dynamic-book-card">

                <div class="dynamic-book-cover">
                    <span>${escapeHTML(book.title)}</span>
                </div>

                <div class="dynamic-book-info">

                    <h5>${escapeHTML(book.title)}</h5>

                    <p>By ${escapeHTML(book.author)}</p>

                    <p>${escapeHTML(book.description)}</p>

                    <span class="badge bg-light text-dark">
                        ${escapeHTML(book.category)}
                    </span>

                    <div class="mt-3">
                        ⭐ ${escapeHTML(book.rating ?? "Not rated")}
                    </div>

                    <div class="book-price mt-2">
                        ₹${escapeHTML(book.price)}
                    </div>

                    <button class="btn btn-primary mt-3 w-100">
                        View Details
                    </button>

                </div>

            </div>
        `;

        card.querySelector("button").addEventListener("click", function () {
            window.location.href =
                `book-details.html?id=${book.bookId}`;
        });

        recommendationList.appendChild(card);

    });
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});

// Start
loadRecommendations();
