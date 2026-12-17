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

            let table = document.getElementById("myTable").getElementsByTagName("tbody")[0];
            let row = table.insertRow();

            row.innerHTML =
                "<td>" + crop + "</td>" +
                "<td>" + qty + "</td>" +
                "<td>" + price + "</td>" +
                "<td>" + loc + "</td>" +
                "<td><span class='status ok'>Active</span></td>";

            form.reset();
        });
    }
});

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