// MUSIC
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

btn.onclick = () => {
  if (music.paused) {
    music.play();
    btn.innerText = "⏸ Pause Music";
  } else {
    music.pause();
    btn.innerText = "🎵 Play Music";
  }
};

// SLIDESHOW
let index = 0;
const slides = document.querySelectorAll(".slide");

setInterval(() => {
  if (slides.length > 0) {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }
}, 3000);

// POPUP
function openLetter() {
  document.getElementById("popup").style.display = "block";
}

function closeLetter() {
  document.getElementById("popup").style.display = "none";
}