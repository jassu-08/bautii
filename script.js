
const startButton = document.getElementById("startButton");

const heading = document.querySelector("h1");
const subtitle = document.querySelector(".subtitle");
const systemText = document.querySelector(".system-text");
const bottomText = document.querySelector(".bottom-text");

startButton.addEventListener("click", () => {

    systemText.textContent = "CONNECTION ESTABLISHED...";

    heading.textContent = "WELCOME, PLAYER.";

    subtitle.textContent =
        "Niko has something special waiting for you.";

    startButton.textContent = "CONTINUE →";

    bottomText.textContent = "NEW YEAR PROTOCOL ACTIVATED";

    startButton.disabled = true;

    document.body.style.transition = "background 1s ease";

});
