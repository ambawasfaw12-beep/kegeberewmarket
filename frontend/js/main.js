document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }
});

function goToMarketplace() {
    const searchInput = document.getElementById("heroSearch");
    const query = searchInput ? searchInput.value.trim() : "";

    if (query) {
        window.location.href = `marketplace.html?search=${encodeURIComponent(query)}`;
    } else {
        window.location.href = "marketplace.html";
    }
}