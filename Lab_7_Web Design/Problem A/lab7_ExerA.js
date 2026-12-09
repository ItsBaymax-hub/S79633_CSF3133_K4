// ============================================================
// lab7_ExerA.js — EcoKampus Volunteer Day
// ============================================================

// ---------- 1. Automatic slideshow ----------
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");

  // Hide all slides first
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Move to the next slide, then loop back to the first one
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Show the current slide (index starts at 0, slideIndex starts at 1)
  slides[slideIndex - 1].style.display = "block";

  // Change the slide again after 3 seconds
  setTimeout(showSlides, 3000);
}

showSlides();

// ---------- 2. Volunteer progress bar ----------
let progress = 0;

// Join button: add 10% each time, up to 100%
document.getElementById("join").addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;

    // Update the bar, the percentage text and the message
    document.getElementById("bar").style.width = progress + "%";
    document.getElementById("percent").textContent = progress + "%";

    // At 100%: show the message and disable the Join button
    if (progress === 100) {
      document.getElementById("message").textContent = "Registration full!";
      document.getElementById("join").disabled = true;
    }
  }
});

// Reset button: back to 0% and re-enable the Join button
document.getElementById("reset").addEventListener("click", function () {
  progress = 0;
  document.getElementById("bar").style.width = "0%";
  document.getElementById("percent").textContent = "0%";
  document.getElementById("message").textContent = "";
  document.getElementById("join").disabled = false;
});

// ---------- 3. FAQ collapsible section ----------
// querySelectorAll gets ALL questions, so each answer opens
// and closes independently of the others.
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // The answer panel is the element right after the button
    const panel = btn.nextElementSibling;

    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
