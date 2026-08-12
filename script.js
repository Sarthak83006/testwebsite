// ===============================
// NAVIGATION
// ===============================

const navLinks = document.querySelectorAll(".options a");

navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        // Remove active state
        navLinks.forEach((item) => item.classList.remove("active"));

        // Add active state
        link.classList.add("active");
    });
});



const playButton = document.querySelector(".play");

playButton.addEventListener("click", () => {
    playButton.classList.toggle("playing");

    const icon = playButton.querySelector("i");

    if (playButton.classList.contains("playing")) {
        icon.classList.remove("ri-play-fill");
        icon.classList.add("ri-pause-fill");
    } else {
        icon.classList.remove("ri-pause-fill");
        icon.classList.add("ri-play-fill");
    }
});



const heroTexts = document.querySelectorAll(".herotext1 h1, .herotext2 h1");

heroTexts.forEach((text, index) => {
    text.style.opacity = "0";
    text.style.transform = "translateY(100px)";

    setTimeout(() => {
        text.style.transition = "all 1s cubic-bezier(.16,1,.3,1)";
        text.style.opacity = "1";
        text.style.transform = "translateY(0)";
    }, 300 + index * 250);
});


const dots = document.querySelectorAll(".dots");

dots.forEach((dot, index) => {
    dot.style.opacity = "0";

    setTimeout(() => {
        dot.style.transition = "all .5s ease";
        dot.style.opacity = "1";
    }, 800 + index * 200);
});




const buttons = document.querySelectorAll(".buttons button");

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-5px)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translateY(0)";
    });
});




const arrow = document.querySelector("#arrow");

arrow.addEventListener("mouseenter", () => {
    arrow.style.transform = "rotate(45deg) scale(1.05)";
});

arrow.addEventListener("mouseleave", () => {
    arrow.style.transform = "rotate(0deg) scale(1)";
});




const image = document.querySelector(".image");

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 60;
    const y = (window.innerHeight / 2 - e.clientY) / 60;

    image.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});


// ===============================
// SCROLL EFFECT
// ===============================

window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    image.style.transform = `translateY(${scrollY * 0.08}px)`;
});


// ===============================
// CURSOR EFFECT
// ===============================

const cursor = document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
});


// Make cursor bigger over clickable elements

const clickableElements = document.querySelectorAll(
    "a, button, .play, #arrow"
);

clickableElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {
        cursor.classList.add("cursor-big");
    });

    element.addEventListener("mouseleave", () => {
        cursor.classList.remove("cursor-big");
    });

});