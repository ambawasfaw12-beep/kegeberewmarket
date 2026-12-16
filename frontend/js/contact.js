document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("cName").value.trim();
        let email = document.getElementById("cEmail").value.trim();
        let msg = document.getElementById("cMsg").value.trim();

        let nameErr = document.getElementById("cNameErr");
        let emailErr = document.getElementById("cEmailErr");
        let msgErr = document.getElementById("cMsgErr");

        nameErr.innerText = "";
        emailErr.innerText = "";
        msgErr.innerText = "";

        let ok = true;

        if (name === "") {
            nameErr.innerText = "Please enter your name";
            ok = false;
        }

        if (email === "") {
            emailErr.innerText = "Please enter your email";
            ok = false;
        } else if (!email.includes("@")) {
            emailErr.innerText = "Email is not valid";
            ok = false;
        }

        if (msg === "") {
            msgErr.innerText = "Please write a message";
            ok = false;
        }

        if (ok) {
            alert("Message sent!");
            form.reset();
        }
    });
});