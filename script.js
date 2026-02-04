// Mobile menu
const mobileBtn = document.getElementById("mobileMenuBtn");
const nav = document.getElementById("mainNav");

mobileBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Page navigation
const links = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const page = link.dataset.page;

        pages.forEach(p => p.classList.remove("active"));
        document.getElementById(page + "-page").classList.add("active");

        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});