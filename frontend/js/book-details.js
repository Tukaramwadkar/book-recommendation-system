
const API_URL = "http://localhost:8080/api/books";

const token = localStorage.getItem("token");

const bookDetails = document.getElementById("bookDetails");

// Get book ID from URL
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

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

// Load book details
async function loadBookDetails() {

    if (!bookId || !/^\d+$/.test(bookId)) {
        bookDetails.textContent = "Invalid book ID.";
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${bookId}`, {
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
            throw new Error("Book not found.");
        }

        const book = await response.json();

        bookDetails.innerHTML = `
            <div class="row justify-content-center">

                <div class="col-lg-8">

                    <div class="dynamic-book-card">

                        <div class="dynamic-book-cover"
                             style="min-height: 250px;">

                            <span>${escapeHTML(book.title)}</span>

                        </div>

                        <div class="dynamic-book-info">

                            <h2>${escapeHTML(book.title)}</h2>

                            <p>
                                <strong>Author:</strong>
                                ${escapeHTML(book.author)}
                            </p>

                            <p>
                                <strong>Category:</strong>
                                ${escapeHTML(book.category)}
                            </p>

                            <p>
                                <strong>Description:</strong><br>
                                ${escapeHTML(book.description)}
                            </p>

                            <h4 class="book-price">
                                ₹${escapeHTML(book.price)}
                            </h4>

                            <p>
                                ⭐ ${escapeHTML(book.rating ?? "Not rated")}
                            </p>

                        </div>

                    </div>

                </div>

            </div>
        `;

    } catch (error) {

        console.error(error);
        bookDetails.textContent = error.message;

    }
}

loadBookDetails();

// ================= REVIEWS =================

const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");
const reviewMessage = document.getElementById("reviewMessage");

// Load existing reviews
async function loadReviews() {

    try {

        const response = await fetch(
            `http://localhost:8080/api/reviews/book/${bookId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to load reviews.");
        }

        const reviews = await response.json();

        reviewsList.innerHTML = "";

        if (reviews.length === 0) {
            reviewsList.textContent = "No reviews yet. Be the first to review!";
            return;
        }

        reviews.forEach(review => {

            const reviewCard = document.createElement("div");

            reviewCard.className = "book-search-box mb-3";

            reviewCard.innerHTML = `
                <h6>⭐ ${escapeHTML(review.rating)} / 5</h6>
                <p class="mb-0">${escapeHTML(review.comment)}</p>
            `;

            reviewsList.appendChild(reviewCard);

        });

    } catch (error) {

        reviewsList.textContent = error.message;

    }
}

// Submit a review
reviewForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const rating = document.getElementById("reviewRating").value;
    const comment = document.getElementById("reviewComment").value.trim();

    reviewMessage.textContent = "Submitting review...";

    try {

        const response = await fetch(
            "http://localhost:8080/api/reviews",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    bookId: Number(bookId),
                    rating: Number(rating),
                    comment: comment
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || "Review submission failed.");
        }

        reviewMessage.style.color = "green";
        reviewMessage.textContent = "Review submitted successfully!";

        reviewForm.reset();

        loadReviews();

    } catch (error) {

        reviewMessage.style.color = "red";
        reviewMessage.textContent = error.message;

    }

});

// Initial reviews
loadReviews();
// ================= AVERAGE RATING =================

async function loadAverageRating() {

    try {

        const response = await fetch(
            `http://localhost:8080/api/reviews/book/${bookId}/average`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to load average rating.");
        }

        const averageRating = await response.json();

        const ratingElement = document.createElement("h5");

        ratingElement.className = "text-primary mt-3";

        ratingElement.textContent =
            `⭐ Average User Rating: ${Number(averageRating).toFixed(1)} / 5`;

        reviewsList.prepend(ratingElement);

    } catch (error) {

        console.error(error);

    }
}

loadAverageRating();
// ================= LOGOUT =================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});