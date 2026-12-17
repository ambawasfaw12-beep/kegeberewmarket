document.addEventListener("DOMContentLoaded", () => {
    const t = () => translations[currentLang];


    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", event => {
            event.preventDefault();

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

            if (isValid) {
                console.log("Login validated:", { email, password });
                alert(currentLang === "am" ? "መግቢያ ተሳክቷል!" : "Login successful! Redirecting...");
                window.location.href = "marketplace.html";
            }
        });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", event => {
            event.preventDefault();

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

            if (isValid) {
                console.log("Signup validated:", {
                    fullName,
                    email,
                    phone,
                    role: role.value
                });
                alert(currentLang === "am" ? "ምዝገባ ተሳክቷል!" : "Account created! Redirecting to login...");
                window.location.href = "login.html";
            }
        });
    }
});