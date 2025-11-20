// 1. Typewriter Effect
const words = ["Business Apps.", "Custom Websites.", "Automated Systems.", "Efficient Workflows."];
let i = 0;
let timer;

function typeWriter() {
    const heading = document.getElementById("typewriter");
    if(!heading) return;
    const word = words[i].split("");
    var loopTyping = function() {
        if (word.length > 0) {
            heading.innerHTML += word.shift();
        } else {
            setTimeout(deleteType, 2000);
            return false;
        }
        timer = setTimeout(loopTyping, 100);
    };
    loopTyping();
}

function deleteType() {
    const heading = document.getElementById("typewriter");
    if(!heading) return;
    const word = words[i].split("");
    var loopDeleting = function() {
        if (word.length > 0) {
            word.pop();
            heading.innerHTML = word.join("");
        } else {
            if (words.length > (i + 1)) {
                i++;
            } else {
                i = 0;
            }
            typeWriter();
            return false;
        }
        timer = setTimeout(loopDeleting, 50);
    };
    loopDeleting();
}
window.addEventListener('DOMContentLoaded', typeWriter);

// 2. Custom Cursor (Desktop Only)
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

window.addEventListener("mousemove", function (e) {
    if(window.innerWidth > 768) { 
        const posX = e.clientX;
        const posY = e.clientY;
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// 3. Navbar Glass Effect on Scroll
window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(3, 0, 20, 0.95)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
    } else {
        navbar.style.background = "rgba(3, 0, 20, 0.7)";
        navbar.style.boxShadow = "none";
    }
});

// 4. Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    const icon = hamburger.querySelector("i");
    if (mobileMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }
});

// Close menu when link is clicked
mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        hamburger.querySelector("i").classList.remove("fa-times");
        hamburger.querySelector("i").classList.add("fa-bars");
    });
});