// ============================================================
// lab7_ExerB.js — KampusFit Club Membership Page
// ============================================================

// ---------- 1. Form progress bar ----------
// There are 4 fields, so each filled field is worth 25%.
const fields = [
  document.getElementById("name"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity"),
];

// Count the filled fields and update the bar, percentage and message.
// The bar goes down again automatically when a field is cleared.
function updateProgress() {
  let filled = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });

  const progress = filled * 25; // 0%, 25%, 50%, 75% or 100%

  document.getElementById("bar").style.width = progress + "%";
  document.getElementById("percent").textContent = progress + "%";

  // Show the message only when the form is complete
  if (progress === 100) {
    document.getElementById("message").textContent = "Ready to submit!";
  } else {
    document.getElementById("message").textContent = "";
  }
}

// Listen to every field: "input" for text fields, "change" for the select.
// Both events call the same function, so clearing a field lowers the bar.
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// ---------- 2. Form submission ----------
// Stop the page from reloading when the user clicks "Sign Up".
// (Browser validation still runs first because all fields are required.)
document.getElementById("signupForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("message").textContent = "Ready to submit!";
});
