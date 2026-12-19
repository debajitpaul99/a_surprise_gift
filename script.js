// Customize these details when you're ready to add your own memories.
const SECRET_WORD = "kittu";
// True runs a five-second test countdown on each page load. Set to false for the real birthday date.
const PREVIEW_SURPRISE = false;
// Add files under dist, then enter their paths here.
const LETTER_IMAGE = ""; // Example: "photos/letter.jpg"
const SURPRISE_VIDEO = "videos/2208009_Debajit_Paul.mp4"; // Example: "videos/surprise.mp4"
const MEMORIES = [
  { src: "photos/little_kittu.jpeg", caption: "Little Kittu" },
  { src: "photos/little_kittu_2.0.jpg", caption: "Little Kittu 2.0" },
  { src: "photos/kittu wearing a sharee.jpg", caption: "Sweet Kittu" },
  { src: "photos/model_kittu.jpg", caption: "Model Kittu" },
  { src: "photos/mermaid_kittu.jpg", caption: "Mermaid Kittu🧜🏻‍♀️" },
  { src: "photos/red_angel_kittu.jpeg", caption: "Red Angel Kittu😇" },
  { src: "photos/photographer_kittu.jpg", caption: "Photographer Kittu" },
  { src: "photos/normal_kittu.jpeg", caption: "Normal Kittu" },
  { src: "photos/poet_kittu.jpeg", caption: "Poet Kittu" },
  { src: "photos/angry_kittu.jpg", caption: "Angry Kittu😡" },
  {
    src: "photos/sad_kittu.jpg",
    caption: "Sad Kittu😔 (She was sad that day)",
  },
  { src: "photos/sleepy_kittu.jpeg", caption: "Sleepy Kittu" },
  {
    src: "photos/spain_supporter_kittu.jpeg",
    caption: "Spain Supporter Kittu🇪🇸",
  },
  { src: "photos/righteous_kittu.jpeg", caption: "Righteous Kittu" },
  { src: "photos/artist_kittu.jpg", caption: "Artist Kittu" },
  { src: "photos/kittu_with_kitty.jpg", caption: "Kittu with Kitty🐱" },
  { src: "photos/kittu_with_pandas.jpeg", caption: "Kittu with Pandas🐼" },
  { src: "photos/shy_kittu.jpg", caption: "Shy Kittu☺️" },
  { src: "photos/laughing_kittu.jpg", caption: "Laughing Kittu😀" },
  { src: "photos/cute_kittu.jpg", caption: "Cute Kittu🥰" },
];
const deadline = PREVIEW_SURPRISE ? Date.now() + 2000 : Date.parse("2027-01-17T00:00:00+06:00");
const waiting = document.querySelector("#waiting"),
  giftPage = document.querySelector("#gift-page"),
  celebration = document.querySelector("#celebration"),
  room = document.querySelector("#room"),
  letterPage = document.querySelector("#letter-page"),
  videoPage = document.querySelector("#video-page"),
  partyPage = document.querySelector("#party-page");
let started = false;
let countdownFinished = false;
let countdownInterval;
function tick() {
  const left = Math.max(0, deadline - Date.now());
  if (left <= 0) {
    if (!countdownFinished) {
      countdownFinished = true;
      clearInterval(countdownInterval);
      waiting.hidden = true;
      giftPage.hidden = false;
    }
    return;
  }
  const n = Math.ceil(left / 1000);
  for (const [id, value] of Object.entries({
    days: Math.floor(n / 86400),
    hours: Math.floor(n / 3600) % 24,
    minutes: Math.floor(n / 60) % 60,
    seconds: n % 60,
  }))
    document.getElementById(id).textContent = String(value).padStart(2, "0");
}
function showCelebration() {
  waiting.hidden = true;
  giftPage.hidden = true;
  room.hidden = true;
  letterPage.hidden = true;
  videoPage.hidden = true;
  partyPage.hidden = true;
  celebration.hidden = false;
  if (!started) {
    started = true;
    startFireworks();
  }
}
tick();
if (!countdownFinished) countdownInterval = setInterval(tick, 100);
document.querySelector("#open-gift").addEventListener("click", showCelebration);
const dialog = document.querySelector("#pass-dialog");
document
  .querySelector("#door")
  .addEventListener("click", () => dialog.showModal());
document
  .querySelector(".close")
  .addEventListener("click", () => dialog.close());
document.querySelector("#pass-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (
    document.querySelector("#passcode").value.trim().toLowerCase() ===
    SECRET_WORD.toLowerCase()
  ) {
    dialog.close();
    celebration.hidden = true;
    room.hidden = false;
    window.scrollTo(0, 0);
  } else {
    document.querySelector("#error").textContent =
      "Hmm, even the door is blushing. Try again!";
  }
});
document.querySelector("#back").addEventListener("click", showCelebration);
const letterImage = document.querySelector("#letter-image");
const surpriseVideo = document.querySelector("#surprise-video");
if (LETTER_IMAGE) {
  letterImage.src = LETTER_IMAGE;
  letterImage.hidden = false;
  document.querySelector("#letter-placeholder").hidden = true;
}
if (SURPRISE_VIDEO) {
  surpriseVideo.src = SURPRISE_VIDEO;
  surpriseVideo.hidden = false;
  document.querySelector("#video-placeholder").hidden = true;
}
function showPage(page) {
  giftPage.hidden = true;
  room.hidden = page !== room;
  letterPage.hidden = page !== letterPage;
  videoPage.hidden = page !== videoPage;
  partyPage.hidden = page !== partyPage;
  celebration.hidden = true;
  if (page !== videoPage) surpriseVideo.pause();
  window.scrollTo(0, 0);
}
document.querySelector("#open-letter").addEventListener("click", () => showPage(letterPage));
document.querySelector("#letter-back").addEventListener("click", () => showPage(room));
document.querySelector("#open-video").addEventListener("click", () => showPage(videoPage));
document.querySelector("#video-back").addEventListener("click", () => showPage(letterPage));
const photos = document.querySelector("#photos");
MEMORIES.forEach((memory, i) => {
  const card = document.createElement("article");
  card.className = "photo";
  card.style.setProperty("--rotate", `${[-3, 2, -2, 2, -2, 3][i % 6]}deg`);
  card.style.setProperty("--delay", `${i * 0.1}s`);
  const image = document.createElement("div");
  image.className = "photo-image";
  if (memory.src) {
    const img = document.createElement("img");
    img.src = memory.src;
    img.alt = memory.caption;
    image.append(img);
  } else image.textContent = "♡";
  const caption = document.createElement("p");
  caption.textContent = memory.caption;
  card.append(image, caption);
  photos.append(card);
});
function startFireworks() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.querySelector("#fireworks"),
    ctx = canvas.getContext("2d");
  let particles = [];
  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  resize();
  addEventListener("resize", resize);
  function burst() {
    if (celebration.hidden) return;
    const x = innerWidth * (0.12 + Math.random() * 0.76),
      y = innerHeight * (0.08 + Math.random() * 0.35),
      colors = ["#e690aa", "#efbb60", "#f4b6c7", "#fff", "#da809b"];
    for (let i = 0; i < 38; i++) {
      let a = (Math.PI * 2 * i) / 38,
        s = 1.2 + Math.random() * 3.1;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 60,
        color: colors[i % colors.length],
      });
    }
  }
  burst();
  setInterval(burst, 750);
  function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.life--;
      ctx.globalAlpha = p.life / 60;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  frame();
}
