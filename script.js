const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const countdown = document.querySelector("[data-countdown]");

if (countdown) {
  const nextWorkshop = new Date(countdown.dataset.nextWorkshop);
  const fields = {
    days: countdown.querySelector("[data-days]"),
    hours: countdown.querySelector("[data-hours]"),
    minutes: countdown.querySelector("[data-minutes]"),
    seconds: countdown.querySelector("[data-seconds]"),
  };

  const updateCountdown = () => {
    const remaining = nextWorkshop.getTime() - Date.now();

    if (remaining <= 0) {
      countdown.setAttribute("aria-label", "The first workshop is happening now or has passed");
      Object.values(fields).forEach((field) => {
        if (field) field.textContent = "00";
      });
      return;
    }

    const days = Math.floor(remaining / 86_400_000);
    const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
    const minutes = Math.floor((remaining % 3_600_000) / 60_000);
    const seconds = Math.floor((remaining % 60_000) / 1_000);

    if (fields.days) fields.days.textContent = String(days).padStart(2, "0");
    if (fields.hours) fields.hours.textContent = String(hours).padStart(2, "0");
    if (fields.minutes) fields.minutes.textContent = String(minutes).padStart(2, "0");
    if (fields.seconds) fields.seconds.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1_000);
}

const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");

if (registrationForm && formMessage) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!registrationForm.checkValidity()) {
      registrationForm.reportValidity();
      return;
    }

    const formData = new FormData(registrationForm);
    const studentName = String(formData.get("name")).trim();
    const workshop = String(formData.get("workshop"));
    formMessage.textContent = `Thanks, ${studentName}! Your browser check is complete for "${workshop}". This demo doesn't send or save registrations.`;
    registrationForm.reset();
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
