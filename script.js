// ================= BOOKING FORM ===========================================================

const bookingForm = document.querySelector("form");
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

// Run booking code only on the booking page
if (bookingForm && checkin && checkout) {
  const today = new Date().toISOString().split("T")[0];

  checkin.min = today;

  checkin.addEventListener("change", function () {
    checkout.min = checkin.value;

    if (checkout.value && checkout.value <= checkin.value) {
      checkout.value = "";
    }
  });

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (checkout.value <= checkin.value) {
      alert("Check-out date must be after check-in date!");
      return;
    }

    alert("Thank you! Your booking request has been received.");
  });
}

// ================= THREE-DOT MENU =============================================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// ============ HOMEPAGE SCROLL ANIMATION ==================================================================

// ============ REPEATING SCROLL ANIMATION ============

const revealElements = document.querySelectorAll(
  ".about, .experiences, .experience-card, .special, .gallery, " +
    ".bar-overlay h1, .bar-overlay p, .bar-overlay .btn, " +
    ".bar-intro h2, .bar-intro p, " +
    ".bar-features h2, .bar-card img, .bar-card h3, .bar-card p",
);

if ("IntersectionObserver" in window) {
  revealElements.forEach(function (element) {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
} else {
  revealElements.forEach(function (element) {
    element.classList.add("show");
  });
}
