//Loads the header for different pages to make my life easeir and also for better code
document.addEventListener("DOMContentLoaded", function(){
    fetch("header.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("header").innerHTML = data;
        })
})