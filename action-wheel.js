(function () {
  const wheel = document.querySelector(".action-wheel");
  if (!wheel) return;

  const toggle = wheel.querySelector(".wheel-toggle");
  toggle.addEventListener("click", () => {
    const open = !wheel.classList.contains("open");
    wheel.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  wheel.querySelectorAll(".wheel-option").forEach((option) => {
    option.addEventListener("click", () => {
      wheel.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && wheel.classList.contains("open")) {
      wheel.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
})();
