
const themeToggle = document.getElementById("themeToggle");

// Load saved theme or use light mode
let savedTheme = localStorage.getItem("campus-theme") || "light";

// Apply selected theme
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

// Set initial theme
applyTheme(savedTheme);

// Change theme when button is clicked
themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme") || "light";

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("campus-theme", newTheme);

    applyTheme(newTheme);
});
