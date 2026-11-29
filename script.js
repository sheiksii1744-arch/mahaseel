document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name").value;

            document.getElementById("result").textContent =
                "شكراً لك " + name + "، تم استلام رسالتك التجريبية.";

            form.reset();

        });

    }

});