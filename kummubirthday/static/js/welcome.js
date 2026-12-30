document.addEventListener("DOMContentLoaded", function () {
  const music = document.getElementById("welcomeMusic");
  const musicButton = document.getElementById("welcomeMusicButton");
  if (!music || !musicButton) return;

  function updateMusicButton() {
    musicButton.textContent = music.paused ? "♫ Play Welcome Music" : "♫ Welcome Music ON";
  }

  // Autoplay is attempted; mobile browsers may require a tap.
  music.play().then(updateMusicButton).catch(updateMusicButton);

  musicButton.addEventListener("click", function () {
    if (music.paused) {
      music.play().then(updateMusicButton).catch(updateMusicButton);
    } else {
      music.pause();
      updateMusicButton();
    }
  });
});
