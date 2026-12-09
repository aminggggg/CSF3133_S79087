/* ===== Automatic slideshow ===== */
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");   // fix: class name
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";           // fix: zero-based index
    setTimeout(showSlides, 3000);                             // fix: pass function, not its result
}
showSlides();

/* ===== Progress bar: Join, percentage text, full message, Reset ===== */
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const fullMsg = document.getElementById("fullMsg");
const joinBtn = document.getElementById("join");              // fix: ID is lowercase
const resetBtn = document.getElementById("reset");

function updateProgress() {
    bar.style.width = progress + "%";                         // fix: add % unit
    percent.textContent = progress + "%";
    if (progress >= 100) {
        fullMsg.textContent = "Registration full!";
        joinBtn.disabled = true;                              // disable Join at 100%
    } else {
        fullMsg.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {                                     // fix: stop at 100
        progress += 10;
        updateProgress();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ===== FAQ: each answer opens and closes independently ===== */
const buttons = document.querySelectorAll(".collapsible");    // fix: dot for class selector
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = button.nextElementSibling;              // the answer right after this button
        if (panel.style.display === "block") {                // fix: === instead of =
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});