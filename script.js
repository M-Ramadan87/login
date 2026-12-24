
document.addEventListener("DOMContentLoaded", function () {

    const chain = document.querySelector(".pull-chain");
    const loginForm = document.querySelector(".login-form");
    const form = document.querySelector("#loginForm");

    if (!chain || !loginForm || !form) {
        console.error("Required HTML elements were not found.");
        return;
    }

    let isLampOn = false;
    let isDragging = false;
    let startY = 0;

    chain.addEventListener("pointerdown", function (event) {

        if (isLampOn) return;

        isDragging = true;
        startY = event.clientY;

        chain.setPointerCapture(event.pointerId);

    });

    chain.addEventListener("pointermove", function (event) {

        if (!isDragging || isLampOn) return;

        const distance = Math.max(0, event.clientY - startY);
        const pull = Math.min(distance, 60);

        chain.style.transform = "translateY(" + pull + "px)";

        if (pull >= 45) {
            turnOnLamp();
        }

    });

    function releaseChain() {

        isDragging = false;

        if (!isLampOn) {
            chain.style.transform = "translateY(0)";
        }

    }

    chain.addEventListener("pointerup", releaseChain);
    chain.addEventListener("pointercancel", releaseChain);

    function turnOnLamp() {

        if (isLampOn) return;

        isLampOn = true;

        document.body.classList.add("light-on");

        loginForm.classList.remove("hidden");

        loginForm.classList.add("show");

        chain.style.transform = "translateY(0)";

        console.log("Lamp ON - Login Form Visible");

    }

    // Demo form submission
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = form.querySelector(
            'input[type="text"]'
        ).value.trim();

        if (!username) return;

        alert("Welcome " + username + "!");

    });

});
