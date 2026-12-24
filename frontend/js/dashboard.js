// =========================
// FARMER: load my crops
// =========================
function loadMyCrops() {
    let table = document.getElementById("myTable");
    if (!table) return;

    let tbody = table.getElementsByTagName("tbody")[0];
    tbody.innerHTML = "";

    fetch("../backend/my_crops.php")
        .then(res => res.json())
        .then(data => {
            if (!data.ok) return;

            let count = document.getElementById("countCrops");
            if (count) count.innerText = data.crops.length;

            if (data.crops.length === 0) {
                tbody.innerHTML = "<tr><td colspan='5'>No harvests yet</td></tr>";
                return;
            }

            data.crops.forEach(function (crop) {
                let statusClass = crop.status === "Active" ? "ok" : "wait";
                let row = document.createElement("tr");
                row.innerHTML =
                    "<td>" + crop.crop_name + "</td>" +
                    "<td>" + crop.quantity + "</td>" +
                    "<td>" + crop.price + "</td>" +
                    "<td>" + (crop.location || "-") + "</td>" +
                    "<td><span class='status " + statusClass + "'>" + crop.status + "</span></td>";
                tbody.appendChild(row);
            });
        })
        .catch(err => console.log("Error:", err));
}

// =========================
// FARMER: add new harvest
// =========================
document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById("addForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let crop = document.getElementById("cropName").value.trim();
            let qty = document.getElementById("qty").value.trim();
            let price = document.getElementById("price").value.trim();
            let loc = document.getElementById("loc").value.trim();

            if (crop === "" || qty === "" || price === "" || loc === "") {
                alert("Please fill all fields");
                return;
            }

            fetch("../backend/add_crop.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    crop_name: crop,
                    quantity: qty,
                    price: price,
                    location: loc
                })
            })
            .then(res => res.json())
            .then(data => {
                if (data.ok) {
                    form.reset();
                    loadMyCrops();
                } else {
                    alert(data.msg || "Could not save");
                }
            })
            .catch(err => alert("Server error: " + err.message));
        });
    }
});

// =========================
// TRADER: load crops
// =========================
function loadTraderCrops() {
    let grid = document.getElementById("tradGrid");
    if (!grid) return;

    fetch("../backend/get_crops.php")
        .then(res => res.json())
        .then(data => {
            if (!data.ok) return;
            grid.innerHTML = "";

            let count = document.getElementById("countCrops");
            if (count) count.innerText = data.crops.length;

            if (data.crops.length === 0) {
                grid.innerHTML = "<p style='color:#9db3a9'>No crops available yet</p>";
                return;
            }

            data.crops.forEach(function (crop) {
                let card = document.createElement("div");
                card.className = "c-card";
                card.innerHTML =
                    "<h3>" + crop.crop_name + "</h3>" +
                    "<p>Farmer: " + crop.farmer_name + "</p>" +
                    "<p>" + crop.quantity + " Quintal</p>" +
                    "<p class='p-green'>" + crop.price + " ETB</p>" +
                    "<button class='main-btn small' onclick='startChat(" + crop.farmer_id + ", \"" + crop.farmer_name + "\")'>Contact</button>";
                grid.appendChild(card);
            });
        })
        .catch(err => console.log("Error:", err));
}

// trader search
function searchTrader() {
    let text = document.getElementById("tSearch").value.toLowerCase();
    let cards = document.querySelectorAll(".c-card");

    cards.forEach(function (card) {
        let name = card.querySelector("h3").innerText.toLowerCase();
        if (name.includes(text)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// =========================
// SESSION CHECK + LOGOUT
// =========================
function checkSession() {
    fetch("../backend/session.php")
        .then(res => res.json())
        .then(data => {
            if (!data.ok) {
                window.location.href = "login.html";
                return;
            }
            let nameEl = document.getElementById("userName");
            if (nameEl) nameEl.innerText = data.name;
        })
        .catch(err => console.log(err));
}

function doLogout() {
    fetch("../backend/logout.php")
        .then(res => res.json())
        .then(() => {
            window.location.href = "login.html";
        });
}

// =========================
// RUN ON PAGE LOAD
// =========================
document.addEventListener("DOMContentLoaded", function () {
    checkSession();
    loadMyCrops();
    loadTraderCrops();
});