const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".sidebar nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

function updateDateTime() {
    const now = new Date();

    document.getElementById("date-time").textContent =
        now.toLocaleString();
}

updateDateTime();
setInterval(updateDateTime, 1000);