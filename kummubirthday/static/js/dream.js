
document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("scratchCanvas");
    const photo = document.getElementById("dreamPhoto");
    const story = document.getElementById("dreamStory");
    const hint = document.getElementById("scratchHint");

    if (!canvas || !photo || !story) return;

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    let isScratching = false;
    let revealed = false;
    let lastCheck = 0;

    function setupCanvas() {

        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Scratch cover design
        const gradient = ctx.createLinearGradient(
            0, 0, rect.width, rect.height
        );

        gradient.addColorStop(0, "#f8b7ce");
        gradient.addColorStop(0.5, "#ffe1eb");
        gradient.addColorStop(1, "#f4abc4");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Decorative cover text
        ctx.fillStyle = "#a8466c";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = "bold 23px cursive";
        ctx.fillText("Our Little Dream ♡", rect.width / 2, rect.height / 2 - 15);

        ctx.font = "14px sans-serif";
        ctx.fillText("Scratch to reveal ✨", rect.width / 2, rect.height / 2 + 20);
    }

    function scratch(event) {

        if (revealed) return;

        const rect = canvas.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 27, 0, Math.PI * 2);
        ctx.fill();

        const now = Date.now();

        if (now - lastCheck > 500) {
            lastCheck = now;
            checkReveal();
        }
    }

    function checkReveal() {

        const imageData = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );

        const data = imageData.data;

        let transparent = 0;
        let total = 0;

        for (let i = 3; i < data.length; i += 32) {
            total++;

            if (data[i] < 80) {
                transparent++;
            }
        }

        const percentage = (transparent / total) * 100;

        if (percentage > 40) {
            revealPhoto();
        }
    }

    function revealPhoto() {

        if (revealed) return;

        revealed = true;

        canvas.style.transition = "opacity 0.8s ease";
        canvas.style.opacity = "0";

        setTimeout(function () {
            canvas.style.display = "none";
            story.classList.add("show");
            hint.textContent = "Our little dream revealed! ❤️";

            story.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 800);
    }

    canvas.addEventListener("pointerdown", function (event) {
        if (revealed) return;

        isScratching = true;
        canvas.setPointerCapture(event.pointerId);
        scratch(event);
    });

    canvas.addEventListener("pointermove", function (event) {
        if (!isScratching || revealed) return;
        scratch(event);
    });

    canvas.addEventListener("pointerup", function () {
        isScratching = false;
    });

    canvas.addEventListener("pointercancel", function () {
        isScratching = false;
    });

    function initialize() {
        if (photo.complete && photo.naturalWidth > 0) {
            setupCanvas();
        }
    }

    if (photo.complete) {
        initialize();
    } else {
        photo.addEventListener("load", initialize, { once: true });
    }

    window.addEventListener("resize", function () {
        if (!revealed && photo.complete && photo.naturalWidth > 0) {
            setupCanvas();
        }
    });

});
