let allCrops = [];
let currentUser = null;

// check who is logged in
function checkUser() {
    return fetch("../backend/session.php")
        .then(res => res.json())
        .then(data => {
            if (data.ok) currentUser = data;
            return data;
        })
        .catch(() => ({ ok: false }));
}

// load crops from database
function loadCrops() {
    fetch("../backend/get_crops.php")
        .then(res => res.json())
        .then(data => {
            if (data.ok) {
                allCrops = data.crops;
                showCrops(allCrops);
            }
        })
        .catch(err => console.log("Error loading crops:", err));
}

function showCrops(list) {
    let grid = document.getElementById("cropGrid");
    grid.innerHTML = "";

    if (list.length === 0) {
        document.getElementById("noResult").style.display = "block";
        return;
    }
    document.getElementById("noResult").style.display = "none";

    list.forEach(function (crop) {
        let card = document.createElement("div");
        card.className = "crop-card";
        card.setAttribute("data-crop", crop.crop_name);

        let icon = "🌾";
        if (crop.crop_name.toLowerCase().includes("coffee")) icon = "☕";
        if (crop.crop_name.toLowerCase().includes("maize")) icon = "🌽";

        // decide button based on who is logged in
        let btnHtml = "";
        if (!currentUser || !currentUser.ok) {
            btnHtml = "<a href='login.html' class='contact-btn'>Login to Contact</a>";
        } else if (currentUser.role === "trader") {
            btnHtml = "<a href='trader-dashboard.html' class='contact-btn'>Contact Farmer</a>";
        } else {
            btnHtml = "<span class='contact-btn' style='opacity:0.5'>Your Crop</span>";
        }

        card.innerHTML =
            "<div class='crop-img'>" + icon + "</div>" +
            "<div class='crop-info'>" +
                "<h3>" + crop.crop_name + "</h3>" +
                "<p class='farmer-name'>Farmer: " + crop.farmer_name + "</p>" +
                "<p class='crop-qty'>" + crop.quantity + " Quintal</p>" +
                "<p class='crop-price'>" + crop.price + " ETB / Quintal</p>" +
                "<p class='crop-loc'>" + (crop.location || "-") + "</p>" +
                btnHtml +
            "</div>";

        grid.appendChild(card);
    });
}

// filter by category
function filterCrops(type, btn) {
    let allBtns = document.querySelectorAll(".filter-btn");
    allBtns.forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");

    if (type === "all") {
        showCrops(allCrops);
    } else {
        let filtered = allCrops.filter(c => c.crop_name === type);
        showCrops(filtered);
    }
}

// search by name
function searchCrops() {
    let text = document.getElementById("searchInput").value.toLowerCase();
    let filtered = allCrops.filter(c => c.crop_name.toLowerCase().includes(text));
    showCrops(filtered);
}

// run on page load
document.addEventListener("DOMContentLoaded", function () {
    checkUser().then(() => {
        loadCrops();
    });

    // read ?search= from home page
    let params = new URLSearchParams(window.location.search);
    let q = params.get("search");
    if (q) {
        document.getElementById("searchInput").value = q;
        setTimeout(function () {
            searchCrops();
        }, 500);
    }
});