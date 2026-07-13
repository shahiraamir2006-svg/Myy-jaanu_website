// Floating Hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";

  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "-20px";
  heart.style.fontSize = (20 + Math.random() * 20) + "px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "9999";
  heart.style.transition = "transform 6s linear, opacity 6s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = "translateY(110vh)";
    heart.style.opacity = "0";
  }, 100);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 600);

// Days Counter
const startDate = new Date("June 21, 2025 00:00:00");

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const counter = document.getElementById("counter");
  if (counter) {
    counter.innerHTML = days + " Days Together ❤️";
  }
}

updateCounter();
setInterval(updateCounter, 1000);

// YES Button
const yesBtn = document.getElementById("yesBtn");

if (yesBtn) {
  yesBtn.onclick = function () {
    document.getElementById("loveContent").style.display = "block";
    this.innerHTML = "I Love You Too ❤️";

    const music = document.getElementById("bgMusic");
    if (music) music.play();
    confetti({
  particleCount: 180,
  spread: 90,
  origin: { y: 0.6 }
});
document.getElementById("popup").style.display = "flex";
  };
}

// NO Button
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 80 + "%";
  });
}

// Letter Button
const letterBtn = document.getElementById("letterBtn");

if (letterBtn) {
  letterBtn.onclick = function () {
    const letter = document.getElementById("secretLetter");

    if (letter.style.display === "block") {
      letter.style.display = "none";
    } else {
      letter.style.display = "block";
      letter.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
}
const text = "Every love story is beautiful... but ours is my favorite ❤️";
let i = 0;

function typeWriter() {
  const typing = document.getElementById("typing");

  if (typing && i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 60);
  }
}

typeWriter();
function closePopup() {
    document.getElementById("popup").style.display = "none";
}
function createRose() {
    const rose = document.createElement("div");
    rose.innerHTML = "🌹";
    rose.style.position = "fixed";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.top = "-30px";
    rose.style.fontSize = (20 + Math.random() * 15) + "px";
    rose.style.pointerEvents = "none";
    rose.style.zIndex = "9999";
    rose.style.animation = "fallRose 8s linear forwards";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 8000);
}

setInterval(createRose, 800);
function closeLetter() {
    document.getElementById("letter").style.display = "none";
}

const foreverBtn = document.querySelector('#popup button');

if (foreverBtn) {
    foreverBtn.onclick = function () {
        closePopup();
        document.getElementById("letter").style.display = "flex";
    };
}
function createButterfly() {
    const butterfly = document.createElement("div");
    butterfly.innerHTML = "🦋";
    butterfly.className = "butterfly";
    butterfly.style.left = Math.random() * 100 + "vw";
    butterfly.style.animationDuration = (6 + Math.random() * 5) + "s";
butterfly.style.transform = "rotate(" + (Math.random() * 360) + "deg)";

    document.body.appendChild(butterfly);

    setTimeout(() => {
        butterfly.remove();
    }, 10000);
}

setInterval(createButterfly, 1200);
document.addEventListener("click", function(e){

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.innerHTML = "✨";

    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },800);

});
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".glass, .timeline").forEach(el=>{
    el.classList.add("animate");
    observer.observe(el);
});
const photos = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
];

const captions = [
  "❤️ My Favorite Smile ❤️",
  "🖤 The Prettiest Soul ✨",
  "🌸 My Beautiful Princess 👑",
  "💖 Forever My Happiness 💖"
];

let currentPhoto = 0;

function showPhoto() {
  document.getElementById("galleryImg").src = photos[currentPhoto];
  document.getElementById("caption").innerHTML = captions[currentPhoto];
}

function nextPhoto() {
  currentPhoto = (currentPhoto + 1) % photos.length;
  showPhoto();
}

function prevPhoto() {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  showPhoto();
}
function showEnding() {
    document.getElementById("ending").style.display = "block";
    document.getElementById("finalBtn").style.display = "none";
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}