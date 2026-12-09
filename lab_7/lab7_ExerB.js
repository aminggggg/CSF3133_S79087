/* ===== Progress bar: 25% for each filled field ===== */
const fields = document.querySelectorAll("#signup input, #signup select");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const readyMsg = document.getElementById("readyMsg");

// Count filled fields and update the bar, percentage text and message
function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });
    const value = filled * 25;                  // 4 fields x 25% = 100%
    bar.style.width = value + "%";
    percent.textContent = value + "%";
    readyMsg.textContent = (value === 100) ? "Ready to submit!" : "";
}

// Update on every change, so clearing a field lowers the progress
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

/* ===== Form submit: stop page reload and confirm ===== */
document.getElementById("signup").addEventListener("submit", function (e) {
    e.preventDefault();
    readyMsg.textContent = "Thank you for joining KampusFit!";
});