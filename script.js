document.addEventListener("DOMContentLoaded", function () {
  const chain = document.querySelector(".pull-chain");
  const loginForm = document.querySelector(".login-form");

  if (!chain || !loginForm) {
    console.error("Missing pull-chain or login-form in HTML");
    return;
  }

  let isLampOn = false;
  let isDragging = false;
  let startY = 0;

  // Start pulling
  chain.addEventListener("pointerdown", function (event) {
    if (isLampOn) return;

    isDragging = true;
    startY = event.clientY;

    chain.setPointerCapture(event.pointerId);
  });

  // Pull movement
  chain.addEventListener("pointermove", function (event) {
    if (!isDragging || isLampOn) return;

    const distance = Math.max(0, event.clientY - startY);
    const pull = Math.min(distance, 60);

    chain.style.transform = "translateY(" + pull + "px)";

    if (pull >= 45) {
      turnOnLamp();
    }
  });

  // Release chain
  function releaseChain() {
    isDragging = false;

    if (!isLampOn) {
      chain.style.transform = "translateY(0)";
    }
  }

  chain.addEventListener("pointerup", releaseChain);
  chain.addEventListener("pointercancel", releaseChain);

  // Turn on lamp
  function turnOnLamp() {
    if (isLampOn) return;

    isLampOn = true;

    document.body.classList.add("light-on");

    loginForm.classList.remove("hidden");

    loginForm.classList.add("show");

    chain.style.transform = "translateY(0)";

    console.log("Lamp turned ON successfully");
  }
});
