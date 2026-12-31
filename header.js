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

function initializeDarkMode() {
    const toggleBtn = document.querySelector('.username');
    const body = document.body;

    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }

    toggleBtn.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
    });
}