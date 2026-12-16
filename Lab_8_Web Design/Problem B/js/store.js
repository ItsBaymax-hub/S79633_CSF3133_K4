/* TechZone Gadget Store - Interactive Cart & UI Logic (js/store.js) */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Toast helper
  const toastEl = document.getElementById("cartToast");
  const toastTitleEl = document.getElementById("cartToastTitle");
  const toastBodyEl = document.getElementById("cartToastBody");

  function showToast(title, message) {
    if (!toastEl || typeof bootstrap === "undefined") return;
    if (toastTitleEl) toastTitleEl.textContent = title;
    if (toastBodyEl) toastBodyEl.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 }).show();
  }

  // 3. Shopping cart state, badge, modal & total
  let cart = [];
  const cartCountBadge = document.getElementById("cartCount");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartEmptyState = document.getElementById("cartEmptyState");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartDeliveryNote = document.getElementById("cartDeliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const cartModalEl = document.getElementById("cartModal");

  function formatRM(amount) {
    return `RM ${amount.toFixed(2)}`;
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountBadge) cartCountBadge.textContent = String(totalCount);
    if (cartTotalEl) cartTotalEl.textContent = formatRM(totalPrice);

    if (cartDeliveryNote) {
      if (totalPrice >= 100) {
        cartDeliveryNote.textContent = "You qualify for FREE campus delivery!";
        cartDeliveryNote.className = "small text-success fw-semibold mb-0";
      } else if (totalPrice > 0) {
        cartDeliveryNote.textContent = `Add ${formatRM(100 - totalPrice)} more for free campus delivery.`;
        cartDeliveryNote.className = "small text-muted mb-0";
      } else {
        cartDeliveryNote.textContent = "Free campus delivery for orders above RM 100.";
        cartDeliveryNote.className = "small text-muted mb-0";
      }
    }

    if (clearCartBtn) clearCartBtn.disabled = cart.length === 0;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
    if (!cartItemsList || !cartEmptyState) return;

    cartItemsList.innerHTML = "";
    if (cart.length === 0) {
      cartEmptyState.classList.remove("d-none");
      cartItemsList.classList.add("d-none");
      return;
    }

    cartEmptyState.classList.add("d-none");
    cartItemsList.classList.remove("d-none");

    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center gap-2 py-3";

      const infoDiv = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "fw-semibold";
      nameEl.textContent = item.name;
      const priceEl = document.createElement("small");
      priceEl.className = "text-muted";
      priceEl.textContent = `${formatRM(item.price)} each`;
      infoDiv.appendChild(nameEl);
      infoDiv.appendChild(priceEl);

      const controlsDiv = document.createElement("div");
      controlsDiv.className = "d-flex align-items-center gap-2";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "btn btn-outline-secondary btn-sm px-2 py-0";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
      minusBtn.addEventListener("click", () => {
        if (item.qty > 1) item.qty -= 1;
        else cart.splice(index, 1);
        renderCart();
      });

      const qtySpan = document.createElement("span");
      qtySpan.className = "fw-semibold px-1";
      qtySpan.textContent = String(item.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "btn btn-outline-secondary btn-sm px-2 py-0";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
      plusBtn.addEventListener("click", () => {
        item.qty += 1;
        renderCart();
      });

      const subtotalEl = document.createElement("span");
      subtotalEl.className = "fw-bold ms-2 text-nowrap";
      subtotalEl.style.minWidth = "78px";
      subtotalEl.style.textAlign = "right";
      subtotalEl.textContent = formatRM(item.price * item.qty);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-sm btn-outline-danger ms-1 py-0 px-2";
      removeBtn.textContent = "×";
      removeBtn.setAttribute("aria-label", `Remove ${item.name} from cart`);
      removeBtn.addEventListener("click", () => {
        cart.splice(index, 1);
        renderCart();
      });

      controlsDiv.append(minusBtn, qtySpan, plusBtn, subtotalEl, removeBtn);
      li.append(infoDiv, controlsDiv);
      cartItemsList.appendChild(li);
    });
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-product");
      const price = parseFloat(btn.getAttribute("data-price") || "0");
      if (!name || price <= 0) return;

      const existing = cart.find((item) => item.name === name);
      if (existing) existing.qty += 1;
      else cart.push({ name, price, qty: 1 });

      renderCart();
      showToast("Added to Cart", `${name} (${formatRM(price)}) added to your cart.`);
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      renderCart();
      showToast("Cart Cleared", "All items have been removed from your cart.");
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      cart = [];
      renderCart();
      if (cartModalEl && typeof bootstrap !== "undefined") {
        bootstrap.Modal.getOrCreateInstance(cartModalEl).hide();
      }
      showToast("Order Placed!", `Thank you! Order total ${formatRM(totalPrice)} received.`);
    });
  }

  renderCart();

  // 4. Smooth scroll & auto-close mobile menu on tap
  const menuCollapse = document.getElementById("menu");
  const navLinks = document.querySelectorAll('.tz-navbar .nav-link[href^="#"]');

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        if (menuCollapse && menuCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
          bootstrap.Collapse.getOrCreateInstance(menuCollapse).hide();
        }
      }
    });
  });

  // 5. Scroll spy for active nav link
  const sections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      const el = id ? document.querySelector(id) : null;
      return el ? { id, el } : null;
    })
    .filter(Boolean);

  if (sections.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const activeId = `#${visible[0].target.id}`;
          navLinks.forEach((link) => {
            const match = link.getAttribute("href") === activeId;
            link.classList.toggle("active", match);
            if (match) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach(({ el }) => observer.observe(el));
  }

  // 6. Contact form validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  const closeContactSuccess = document.getElementById("closeContactSuccess");

  if (closeContactSuccess && contactSuccess) {
    closeContactSuccess.addEventListener("click", () => {
      contactSuccess.classList.add("d-none");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        if (contactSuccess) contactSuccess.classList.add("d-none");
        return;
      }

      const nameVal = document.getElementById("name").value.trim();
      const msgSpan = document.getElementById("contactSuccessMsg");
      if (msgSpan) msgSpan.textContent = `Thanks, ${nameVal}! Our TechZone team will reply soon.`;
      if (contactSuccess) contactSuccess.classList.remove("d-none");
      showToast("Message Sent", `Thank you for contacting us, ${nameVal}!`);
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});