const film = document.getElementById("film");
const sound = document.getElementById("sound");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// The film plays only while it is on the screen, and only if motion is welcome.
new IntersectionObserver(
  ([{ isIntersecting }]) => {
    if (!isIntersecting) film.pause();
    else if (!still) film.play().catch(() => {});
  },
  { threshold: 0.3 },
).observe(film);
sound.addEventListener("click", () => {
  const on = film.muted;
  film.muted = !on;
  if (on) film.currentTime = 0;
  sound.textContent = on ? "Turn sound off" : "Play with sound";
  film.play();
});
