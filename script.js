const restartBtn = document.getElementById("restart-wave");
const waveMask = document.querySelector(".wave-mask");
const percentText = document.querySelector(".percent");

const riseDuration = 10000; // 8 seconds

function startPercentageCounter() {
    let start = performance.now();

    function update(now) {
        const progress = Math.min((now - start) / riseDuration, 1);
        const value = Math.floor(progress * 100);

        if (progress < 1) {
            percentText.textContent = value + "%";
            requestAnimationFrame(update);
        } else {
            percentText.style.opacity = "0";

            setTimeout(() => {
                percentText.textContent = "CC120";
                percentText.style.opacity = "1";
            }, 1800);
            setTimeout(() => {
                percentText.style.opacity = "0";
            }, 3600);

            
            setTimeout(() => {
                percentText.textContent = "Lucas Minzoni";
                percentText.style.opacity = "1";
            }, 6400);
        }
    }

    requestAnimationFrame(update);
}

restartBtn.addEventListener("click", () => {
    waveMask.classList.remove("animate-waves");
    void waveMask.offsetWidth;

    percentText.textContent = "0%";
    percentText.style.opacity = "1";

    waveMask.classList.add("animate-waves");
    startPercentageCounter();
});

startPercentageCounter();
