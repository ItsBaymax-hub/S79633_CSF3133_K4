/* Pantai Permai Resort - Interactive Behaviours (js/theme.js) */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Tahun footer automatik
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Halang pengguna pilih tarikh check-in yang sudah lepas
  const checkInInput = document.getElementById("checkInDate");
  if (checkInInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    checkInInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // 3. Fungsi bantuan untuk papar Toast notification
  const toastEl = document.getElementById("resortToast");
  const toastTitleEl = document.getElementById("resortToastTitle");
  const toastBodyEl = document.getElementById("resortToastBody");

  function showToast(title, message) {
    if (!toastEl || typeof bootstrap === "undefined") {
      return;
    }
    if (toastTitleEl) toastTitleEl.textContent = title;
    if (toastBodyEl) toastBodyEl.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4500 }).show();
  }

  // 4. Smooth scrolling & auto-tutup menu mudah alih selepas tap
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll('.site-navbar .nav-link[href^="#"]');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });

        if (mainNav && mainNav.classList.contains("show") && typeof bootstrap !== "undefined") {
          bootstrap.Collapse.getOrCreateInstance(mainNav).hide();
        }
      }
    });
  });

  // 5. Scroll Spy - tanda pautan navbar .active mengikut seksyen di skrin
  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      const section = id ? document.querySelector(id) : null;
      return section ? { id, section } : null;
    })
    .filter(Boolean);

  function setActiveLink(activeId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === activeId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (trackedSections.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveLink(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    trackedSections.forEach(({ section }) => observer.observe(section));
  }

  // 6. Butang "Book" & "Claim Offer" - auto-pilih bilik dalam borang
  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll("[data-room-select]");
  const offerModalEl = document.getElementById("offerModal");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room-select");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
        roomSelect.dispatchEvent(new Event("change"));
      }

      if (offerModalEl && offerModalEl.contains(btn) && typeof bootstrap !== "undefined") {
        bootstrap.Modal.getOrCreateInstance(offerModalEl).hide();
      }

      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (selectedRoom) {
        showToast("Room Selected", `${selectedRoom} has been selected in the form.`);
      }
    });
  });

  // Butang Copy Code dalam modal
  const copyPromoBtn = document.getElementById("copyPromoBtn");
  const promoCodeEl = document.getElementById("promoCodeText");
  if (copyPromoBtn && promoCodeEl) {
    copyPromoBtn.addEventListener("click", () => {
      const code = promoCodeEl.textContent.trim();
      const handleCopied = () => {
        copyPromoBtn.textContent = "Copied!";
        showToast("Promo Code Copied", `Use code ${code} in your special request.`);
        window.setTimeout(() => {
          copyPromoBtn.textContent = "Copy Code";
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(code)
          .then(handleCopied)
          .catch(() => showToast("Promo Code Ready", `Enter code ${code} in your special request.`));
      } else {
        showToast("Promo Code Ready", `Enter code ${code} in your special request.`);
      }
    });
  }

  // 7. Validasi borang tempahan (.needs-validation)
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");
  const successMessage = document.getElementById("formSuccessMessage");
  const closeSuccessAlertBtn = document.getElementById("closeSuccessAlert");

  if (closeSuccessAlertBtn && successAlert) {
    closeSuccessAlertBtn.addEventListener("click", () => {
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (successAlert) successAlert.classList.add("d-none");
        return;
      }

      const guestName = document.getElementById("fullName").value.trim();
      const roomChoice = document.getElementById("roomType").value;
      const nights = document.getElementById("numNights").value;

      if (successMessage) {
        successMessage.textContent = `Thank you, ${guestName}! We have received your enquiry for the ${roomChoice} (${nights} night${nights === "1" ? "" : "s"}). Our front desk will reply within 24 hours.`;
      }
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      showToast("Enquiry Sent!", `Thanks ${guestName}, we'll confirm your ${roomChoice} shortly.`);
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }
});