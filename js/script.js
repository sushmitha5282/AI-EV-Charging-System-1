
// =====================================
// VOLTGO - EV CHARGING SYSTEM
// JavaScript Functionality
// =====================================


// 1. Station Button Function

function showMessage() {

    const message = document.getElementById("message");

    message.innerHTML =
        "Welcome to VoltGo! Charging station discovery is ready.";

    message.style.color = "#36E6A0";

}


// 2. Smooth Navigation

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// 3. Welcome Message

window.addEventListener("load", function() {

    console.log(
        "VoltGo EV Charging Platform Loaded Successfully!"
    );

});


// 4. Current Year

const year = new Date().getFullYear();

console.log("Project Year:", year);
