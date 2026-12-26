
/* ==================================
   CHRISTMAS LETTER FOR EVAN
   Made by Ndut gemas ❤️
================================== */


// ==================================
// 1. ELEMENTS
// ==================================

const opening = document.getElementById("opening");
const mainWebsite = document.getElementById("mainWebsite");

const sleigh = document.getElementById("sleigh");
const deliveredLetter = document.getElementById("deliveredLetter");

const deliveryText = document.getElementById("deliveryText");
const openArea = document.getElementById("openArea");
const openButton = document.getElementById("openButton");

const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");


// ==================================
// 2. MUSIC
// ==================================

let isPlaying = false;

async function startMusic() {

    try {

        await music.play();

        isPlaying = true;
        musicButton.textContent = "♫";

    } catch (error) {

        isPlaying = false;

        console.log(
            "Autoplay diblokir browser. Menunggu interaksi pengguna."
        );

    }

}


// Coba putar musik ketika halaman dibuka
window.addEventListener("load", () => {

    startMusic();

});


// Tombol musik
musicButton.addEventListener("click", async () => {

    if (isPlaying) {

        music.pause();

        isPlaying = false;

        musicButton.textContent = "♪";

    } else {

        await startMusic();

    }

});


// ==================================
// 3. SANTA ARRIVAL
// ==================================

window.addEventListener("load", () => {

    // Santa mulai turun
    setTimeout(() => {

        sleigh.classList.add("animate");

        deliveryText.textContent =
            "Santa is coming with a special gift... 🎅🏻";

    }, 700);


    // Surat diberikan
    setTimeout(() => {

        deliveredLetter.classList.add("show");

        deliveryText.textContent =
            "A special letter has arrived for you! 💌";

    }, 4500);


    // Tombol muncul
    setTimeout(() => {

        openArea.classList.add("show");

    }, 5300);

});


// ==================================
// 4. OPEN CHRISTMAS LETTER
// ==================================

openButton.addEventListener("click", async () => {

    // Coba putar musik lagi jika autoplay gagal
    if (!isPlaying) {
        await startMusic();
    }

    opening.classList.add("opening-exit");

    setTimeout(() => {

        opening.style.display = "none";

        mainWebsite.classList.add("show");

        musicButton.style.display = "flex";

        showSlide(0);

    }, 800);

});


// ==================================
// 5. SLIDE NAVIGATION
// ==================================

const slides = document.querySelectorAll(
    ".main-website .slide"
);

const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

const slideCounter = document.getElementById("slideCounter");

let currentSlide = 0;


function showSlide(index) {

    if (index < 0 || index >= slides.length) {
        return;
    }

    // Hilangkan slide sebelumnya
    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    // Tampilkan slide baru
    currentSlide = index;

    slides[currentSlide].classList.add("active");

    // Kembalikan posisi scroll ke atas setiap ganti slide
mainWebsite.scrollTo({
    top: 0,
    behavior: "auto"
});

    // Update nomor slide
    slideCounter.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0");


    // Tombol previous
    prevButton.disabled = currentSlide === 0;


    // Tombol next
    if (currentSlide === slides.length - 1) {

        nextButton.textContent = "START AGAIN ♡";

    } else {

        nextButton.textContent = "NEXT →";

    }

}


// Previous
prevButton.addEventListener("click", () => {

    showSlide(currentSlide - 1);

});


// Next
nextButton.addEventListener("click", () => {

    if (currentSlide < slides.length - 1) {

        showSlide(currentSlide + 1);

    } else {

        showSlide(0);

    }

});


// Navigasi keyboard
document.addEventListener("keydown", (event) => {

    if (!mainWebsite.classList.contains("show")) {
        return;
    }

    if (event.key === "ArrowRight") {

        if (currentSlide < slides.length - 1) {
            showSlide(currentSlide + 1);
        }

    }

    if (event.key === "ArrowLeft") {

        if (currentSlide > 0) {
            showSlide(currentSlide - 1);
        }

    }

});


// ==================================
// 6. SNOW ANIMATION
// ==================================

const snowContainer = document.getElementById("snowContainer");

function createSnow() {

    const snow = document.createElement("span");

    snow.className = "snowflake";

    snow.textContent =
        Math.random() > 0.5 ? "❄" : "✧";

    snow.style.left =
        Math.random() * 100 + "%";

    snow.style.opacity =
        Math.random() * 0.7 + 0.2;

    snow.style.fontSize =
        Math.random() * 10 + 8 + "px";

    const duration =
        Math.random() * 5 + 5;

    snow.style.animationDuration =
        duration + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => {

        snow.remove();

    }, duration * 1000);

}


// Salju turun terus menerus
setInterval(createSnow, 180);


// ==================================
// 7. PHOTO CHECK
// ==================================

document.querySelectorAll(".photo-card img").forEach(img => {

    img.addEventListener("error", () => {

        console.error(
            "Foto tidak ditemukan: " + img.src
        );

        img.alt = "Foto belum ditemukan";

    });

});


// ==================================
// FINISH
// ==================================

console.log(
    "Merry Christmas, Evan! Made with love by Ndut gemas ❤️"
);
