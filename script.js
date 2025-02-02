const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleButton.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Dark mode styles
const darkModeStyles = `
.dark-mode {
    background-color: #222;
    color: #fff;
}
.dark-mode .trend {
    background-color: #333;
    color: #fff;
}
.dark-mode header, .dark-mode footer {
    background-color: #444;
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = darkModeStyles;
document.head.appendChild(styleSheet);
