//Loads the header
document.addEventListener("DOMContentLoaded", function() {
    fetch("header.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("header").innerHTML = data;

            // Initialize dark mode
            initializeDarkMode();
        })
        .catch(error => console.error("Header failed to load:", error));
});