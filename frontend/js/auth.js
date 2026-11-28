
// Backend API Base URL
const API_URL = "http://localhost:8080/api/users";

// ================= COMMON RESPONSE HANDLER =================

async function getResponseData(response) {

    const responseText = await response.text();

    try {
        return JSON.parse(responseText);
    } catch (error) {
        return { message: responseText };
    }
}


// ================= REGISTER FUNCTION =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        if (password !== confirmPassword) {
            message.style.color = "red";
            message.textContent = "Passwords do not match!";
            return;
        }

        try {

            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            const data = await getResponseData(response);

            if (response.ok) {

                message.style.color = "green";
                message.textContent = "Registration successful!";

                registerForm.reset();

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1500);

            } else {

                message.style.color = "red";
                message.textContent =
                    data.error || data.message || "Registration failed!";

            }

        } catch (error) {

            message.style.color = "red";
            message.textContent = "Unable to connect to server!";

        }

    });

}


// ================= LOGIN FUNCTION =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {

            message.textContent = "Logging in...";

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await getResponseData(response);

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || "Invalid email or password!"
                );
            }

            if (!data.token || !data.role) {
                throw new Error("Token or user role is missing!");
            }

            // Save login details
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            message.style.color = "green";
            message.textContent = "Login successful!";

            // Redirect according to role
            setTimeout(() => {

                if (data.role === "ADMIN") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "books.html";
                }

            }, 1000);

        } catch (error) {

            console.error("Login error:", error);

            message.style.color = "red";
            message.textContent = error.message;

        }

    });

}
