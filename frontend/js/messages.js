// currently open chat partner
let currentWith = 0;
let currentName = "";

// =========================
// load contact list
// =========================
function loadContacts() {
    let box = document.getElementById("contactList");
    if (!box) return;

    fetch("../backend/get_contacts.php")
        .then(res => res.json())
        .then(data => {
            box.innerHTML = "";

            if (!data.ok || data.contacts.length === 0) {
                box.innerHTML = "<p class='no-msg'>No conversations yet</p>";
                return;
            }

            data.contacts.forEach(function (c) {
                let item = document.createElement("div");
                item.className = "contact-item";
                item.innerHTML = "<strong>" + c.full_name + "</strong><small>" + c.role + "</small>";
                item.onclick = function () {
                    openChat(c.id, c.full_name);
                };
                box.appendChild(item);
            });
        })
        .catch(err => console.log(err));
}

// =========================
// open a chat with a user
// =========================
function openChat(userId, name) {
    currentWith = userId;
    currentName = name;

    let head = document.getElementById("chatHead");
    if (head) head.innerText = "Chat with " + name;

    loadMessages();
}

// =========================
// load messages between me and currentWith
// =========================
function loadMessages() {
    let body = document.getElementById("chatBody");
    if (!body || currentWith === 0) return;

    fetch("../backend/get_messages.php?with=" + currentWith)
        .then(res => res.json())
        .then(data => {
            body.innerHTML = "";

            if (!data.ok || data.messages.length === 0) {
                body.innerHTML = "<p class='no-msg'>No messages yet</p>";
                return;
            }

            data.messages.forEach(function (m) {
                let div = document.createElement("div");
                div.className = "msg-bubble";
                div.innerHTML =
                    "<strong>" + m.sender_name + "</strong>" +
                    "<p>" + m.body + "</p>";
                body.appendChild(div);
            });

            body.scrollTop = body.scrollHeight;
        })
        .catch(err => console.log(err));
}

// =========================
// send message
// =========================
function sendMsg() {
    let input = document.getElementById("msgInput");
    if (!input) return;

    if (currentWith === 0) {
        alert("Select a contact first");
        return;
    }

    let text = input.value.trim();
    if (text === "") return;

    fetch("../backend/send_message.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            receiver_id: currentWith,
            body: text
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            input.value = "";
            loadMessages();
            loadContacts();
        } else {
            alert(data.msg || "Could not send");
        }
    })
    .catch(err => alert("Server error: " + err.message));
}

// =========================
// trader clicks "Contact" on a crop card
// =========================
function startChat(farmerId, farmerName) {
    openChat(farmerId, farmerName);

    // scroll to message box
    let box = document.getElementById("chatBody");
    if (box) box.scrollIntoView({ behavior: "smooth" });
}

// =========================
// run on load
// =========================
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("contactList")) {
        loadContacts();
    }
});