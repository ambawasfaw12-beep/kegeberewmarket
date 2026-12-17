function filterCrops(type, btn) {
    let cards = document.querySelectorAll(".crop-card");
    let shown = 0;
    console.log(cards)

    let allBtns = document.querySelectorAll(".filter-btn");
    allBtns.forEach(function (b) {
        b.classList.remove("active");
    });
    if (btn) btn.classList.add("active");

    cards.forEach(function (card) {
        let cropType = card.getAttribute("data-crop");
        if (type === "all" || cropType === type) {
            card.style.display = "block";
            shown++;
        } else {
            card.style.display = "none";
        }
    });

    checkEmpty(shown);
}

function searchCrops() {
    let text = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".crop-card");
    let shown = 0;

    cards.forEach(function (card) {
        let name = card.querySelector("h3").innerText.toLowerCase();
        if (name.includes(text)) {
            card.style.display = "block";
            shown++;
        } else {
            card.style.display = "none";
        }
    });

    checkEmpty(shown);
}

function checkEmpty(count) {
    let msg = document.getElementById("noResult");
    if (count === 0) {
        msg.style.display = "block";
    } else {
        msg.style.display = "none";
    }
}

window.addEventListener("DOMContentLoaded", function () {
    let params = new URLSearchParams(window.location.search);
    let q = params.get("search");
    if (q) {
        document.getElementById("searchInput").value = q;
        searchCrops();
    }
});