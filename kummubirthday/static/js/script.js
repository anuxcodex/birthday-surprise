
// Kummu's magical flower shower 🌸

document.addEventListener("DOMContentLoaded", function () {

    const flowers = ["🌸", "🤍", "🌼", "✨"];

    function createFlower() {
        const flower = document.createElement("div");

        flower.classList.add("falling-petal");
        flower.innerText =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.animationDuration =
            (5 + Math.random() * 5) + "s";

        flower.style.fontSize =
            (16 + Math.random() * 18) + "px";

        document.body.appendChild(flower);

        setTimeout(function () {
            flower.remove();
        }, 10000);
    }

    setInterval(createFlower, 650);

});
// Kummu's cake cutting interaction 🎂

document.addEventListener("DOMContentLoaded", function () {

    const scene = document.getElementById("cakeScene");
    const cake = document.getElementById("birthdayCake");
    const knife = document.getElementById("cakeKnife");
    const instruction = document.getElementById("swipeInstruction");
    const celebration = document.getElementById("cakeCelebration");

    if (!scene || !cake) return;

    let startX = 0;
    let startY = 0;
    let cutDone = false;

    scene.addEventListener("pointerdown", function (event) {
        if (cutDone) return;

        startX = event.clientX;
        startY = event.clientY;

        scene.setPointerCapture(event.pointerId);
    });

    scene.addEventListener("pointerup", function (event) {
        if (cutDone) return;

        const distanceX = Math.abs(event.clientX - startX);
        const distanceY = Math.abs(event.clientY - startY);

        if (distanceX > 65 && distanceX > distanceY) {
            cutDone = true;

            scene.classList.add("cutting");
            instruction.textContent = "Yayyy! Cake cut ho gaya! ❤️";

            setTimeout(function () {
                celebration.classList.add("show");
                document.querySelector(".flame").style.display = "none";

                // Celebration confetti 🎊
                const confetti = ["💗", "🎉", "✨", "🌸", "🎊"];

                for (let i = 0; i < 35; i++) {
                    const item = document.createElement("div");
                    item.textContent =
                        confetti[Math.floor(Math.random() * confetti.length)];

                    item.style.position = "fixed";
                    item.style.left = Math.random() * 100 + "vw";
                    item.style.top = "-30px";
                    item.style.fontSize = "24px";
                    item.style.zIndex = "999";
                    item.style.pointerEvents = "none";
                    item.style.animation =
                        `petalFall ${3 + Math.random() * 3}s linear forwards`;

                    document.body.appendChild(item);

                    setTimeout(() => item.remove(), 6500);
                }
            }, 900);
        }
    });
});
<script>
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicToggle");

music.volume = 1;

async function startMusic() {
  try {
    await music.play();
    btn.textContent = "♫ Music ON";
  } catch (error) {
    btn.textContent = "♫ Tap to Play";
  }
}

window.addEventListener("load", startMusic);

btn.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    btn.textContent = "♫ Music OFF";
  }
});
</script>
