(function () {
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicToggle");

    if (!music || !button) return;

    const savedTime = Number(sessionStorage.getItem("birthdayMusicTime") || 0);
    const wasPlaying = sessionStorage.getItem("birthdayMusicPlaying") === "true";

    function updateButton() {
        button.textContent = music.paused ? "🔇 Music OFF" : "🔊 Music ON";
    }

    function saveMusicState() {
        sessionStorage.setItem("birthdayMusicTime", music.currentTime);
        sessionStorage.setItem("birthdayMusicPlaying", String(!music.paused));
    }

    music.addEventListener("timeupdate", saveMusicState);
    music.addEventListener("play", updateButton);
    music.addEventListener("pause", updateButton);

    music.addEventListener("loadedmetadata", async function () {
        if (savedTime < music.duration) {
            music.currentTime = savedTime;
        }

        if (wasPlaying) {
            try {
                await music.play();
            } catch (error) {
                updateButton();
            }
        }
    });

    // Dream page ka music button
    if (window.location.pathname === "/dream") {
        button.addEventListener("click", async function () {
            if (music.paused) {
                try {
                    await music.play();
                } catch (error) {
                    console.log("Music could not start", error);
                }
            } else {
                music.pause();
            }
            updateButton();
            saveMusicState();
        });
    }

    window.addEventListener("pagehide", saveMusicState);
    updateButton();
})();
