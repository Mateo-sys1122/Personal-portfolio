// Elements used by the features
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const topButton = document.getElementById("to-top");
const year = document.getElementById("year");

//light theme
function toggleTheme() {
    const isPaper = root.classList.toggle("paper");
    themeButton.textContent = isPaper ? "Ink theme" : "Paper theme";
}

//backto top
function updateTopButton() {
    topButton.hidden = window.scrollY < 400;
}

function scrollToTop() {
    window.scrollTo({ top: 0 });
}

//current year
year.textContent = new Date().getFullYear();

themeButton.addEventListener("click", toggleTheme);
topButton.addEventListener("click", scrollToTop);
window.addEventListener("scroll", updateTopButton);
updateTopButton();

//dynamic content
const langButtons = document.querySelectorAll(".lang");
const langInfo = document.getElementById("lang-info");
langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        langButtons.forEach(function (other) {
            other.setAttribute("aria-pressed", other === button);
        });
        langInfo.textContent = button.dataset.info;
    });
});
