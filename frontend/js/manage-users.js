
const API_URL = "http://localhost:8080/api";

document.addEventListener("DOMContentLoaded", function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const tableBody = document.getElementById("usersTableBody");
    const totalUsers = document.getElementById("totalUsers");

    // Check Admin Login
    if (!token || role !== "ADMIN") {
        alert("Access denied! Admin login required.");
        window.location.href = "login.html";
        return;
    }

    // Fetch All Users
    async function loadUsers() {

        try {

            const response = await fetch(`${API_URL}/users/all`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("Unable to fetch users!");
            }

            const users = await response.json();

            // Update Total Users
            totalUsers.textContent = users.length;

            // Check Empty Users
            if (users.length === 0) {

                tableBody.innerHTML = `
                    <tr>
                        <td colspan="4" class="text-center">
                            No registered users found.
                        </td>
                    </tr>
                `;

                return;
            }

            // Display Users
            tableBody.innerHTML = users.map(user => `
                <tr>
                    <td>${user.userId}</td>
                    <td>${escapeHTML(user.name)}</td>
                    <td>${escapeHTML(user.email)}</td>
                    <td>
                        <span class="badge ${user.role === "ADMIN" ? "bg-danger" : "bg-primary"}">
                            ${escapeHTML(user.role)}
                        </span>
                    </td>
                </tr>
            `).join("");

        } catch (error) {

            console.error(error);

            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center text-danger">
                        Failed to load users. Please try again.
                    </td>
                </tr>
            `;
        }
    }

    // Safely display text received from the API
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    loadUsers();

});
