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