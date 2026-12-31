
const startButton = document.getElementById("startButton");
const intro = document.querySelector(".intro");
const nextScreen = document.getElementById("nextScreen");

startButton.addEventListener("click", () => {

    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
        nextScreen.classList.remove("hidden");
        nextScreen.classList.add("show");
    }, 500);

});

