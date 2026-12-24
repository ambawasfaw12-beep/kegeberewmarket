document.addEventListener("DOMContentLoaded", () => {
    const t = () => translations[currentLang];

    // LOGIN FORM
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            const emailError = document.getElementById("emailError");
            const passwordError = document.getElementById("passwordError");

            emailError.textContent = "";
            passwordError.textContent = "";
            let isValid = true;

            if (!email) {
                emailError.textContent = t().err_email_required;
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                emailError.textContent = t().err_email_invalid;
                isValid = false;
            }

            if (!password) {
                passwordError.textContent = t().err_password_required;
                isValid = false;
            } else if (password.length < 6) {
                passwordError.textContent = t().err_password_short;
                isValid = false;
            }

            if (!isValid) return;

            // send to backend
            fetch("../backend/login.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email, password: password })
            })
                .then(res => res.json())
                .then(data => {
                    if (data.ok) {
                        // redirect based on role
                        if (data.role === "farmer") {
                            window.location.href = "farmer-dashboard.html";
                        } else {
                            window.location.href = "trader-dashboard.html";
                        }
                    } else {
                        alert(data.msg || "Login failed");
                    }
                })
                .catch(err => {
                    alert("Server error: " + err.message);
                });
        });
    }

    // SIGNUP FORM
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const role = document.querySelector('input[name="role"]:checked');
            const password = document.getElementById("password").value.trim();
            const confirmPassword = document.getElementById("confirmPassword").value.trim();

            const fullNameError = document.getElementById("fullNameError");
            const emailError = document.getElementById("emailError");
            const phoneError = document.getElementById("phoneError");
            const roleError = document.getElementById("roleError");
            const passwordError = document.getElementById("passwordError");
            const confirmPasswordError = document.getElementById("confirmPasswordError");

            [fullNameError, emailError, phoneError, roleError, passwordError, confirmPasswordError]
                .forEach(el => el.textContent = "");

            let isValid = true;

            if (!fullName) {
                fullNameError.textContent = t().err_name_required;
                isValid = false;
            }

            if (!email) {
                emailError.textContent = t().err_email_required;
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                emailError.textContent = t().err_email_invalid;
                isValid = false;
            }

            if (!phone) {
                phoneError.textContent = t().err_phone_required;
                isValid = false;
            } else if (!/^\+?[0-9\s\-]{9,15}$/.test(phone)) {
                phoneError.textContent = t().err_phone_invalid;
                isValid = false;
            }

            if (!role) {
                roleError.textContent = t().err_role_required;
                isValid = false;
            }

            if (!password) {
                passwordError.textContent = t().err_password_required;
                isValid = false;
            } else if (password.length < 6) {
                passwordError.textContent = t().err_password_short;
                isValid = false;
            }

            if (!confirmPassword) {
                confirmPasswordError.textContent = t().err_confirm_required;
                isValid = false;
            } else if (password !== confirmPassword) {
                confirmPasswordError.textContent = t().err_password_mismatch;
                isValid = false;
            }

            if (!isValid) return;

            // send to backend
            fetch("../backend/signup.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    full_name: fullName,
                    email: email,
                    phone: phone,
                    password: password,
                    role: role.value
                })
            })
                .then(res => res.json())
                .then(data => {
                    if (data.ok) {
                        alert(currentLang === "am" ? "ምዝገባ ተሳክቷል! ወደ መግቢያ ይሂዱ" : "Account created! Please login.");
                        window.location.href = "login.html";
                    } else {
                        alert(data.msg || "Signup failed");
                    }
                })
                .catch(err => {
                    alert("Server error: " + err.message);
                });
        });
    }
});