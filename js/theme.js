(function () {
    "use strict";

    const root = document.documentElement;
    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = document.querySelector(".theme-icon");
    const themeText = document.querySelector(".theme-toggle-text");

    const savedTheme = localStorage.getItem("portfolio-theme");

    function getPreferredTheme() {
        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }

        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function updateTheme(theme) {
        root.setAttribute("data-theme", theme);

        if (!themeToggle) {
            return;
        }

        const isDark = theme === "dark";

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeToggle.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀️" : "🌙";
        }

        if (themeText) {
            themeText.textContent = isDark ? "Light" : "Dark";
        }
    }

    updateTheme(getPreferredTheme());

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            const currentTheme =
                root.getAttribute("data-theme") || "light";

            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";

            localStorage.setItem(
                "portfolio-theme",
                newTheme
            );

            updateTheme(newTheme);
        });
    }
})();