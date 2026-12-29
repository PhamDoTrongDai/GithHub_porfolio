(() => {
  const STORAGE_COLOR_KEY = "portfolio_lamp_color";
  const VALID_COLORS = ["cyan", "indigo", "amber", "rose", "emerald"];

  const root = document.documentElement;
  const lampBtn = document.getElementById("desk-lamp-toggle");
  const swatches = Array.from(document.querySelectorAll(".lamp-swatch"));

  // Luôn khởi tạo ở trạng thái tắt đèn khi vào trang
  let isLampOn = false;
  let currentColor = localStorage.getItem(STORAGE_COLOR_KEY) || "cyan";
  if (!VALID_COLORS.includes(currentColor)) currentColor = "cyan";

  function renderLamp() {
    root.classList.toggle("lamp-is-off", !isLampOn);
    root.dataset.lampColor = currentColor;

    if (lampBtn) lampBtn.setAttribute("aria-pressed", String(isLampOn));
    swatches.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lampColor === currentColor);
    });
  }

  function toggleLampWithPull() {
    isLampOn = !isLampOn;

    if (lampBtn) {
      lampBtn.classList.remove("cord-pulling");
      void lampBtn.offsetWidth;
      lampBtn.classList.add("cord-pulling");
      window.setTimeout(() => lampBtn.classList.remove("cord-pulling"), 380);
    }

    renderLamp();
  }

  lampBtn?.addEventListener("click", toggleLampWithPull);

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextColor = btn.dataset.lampColor;
      if (!VALID_COLORS.includes(nextColor)) return;
      currentColor = nextColor;
      localStorage.setItem(STORAGE_COLOR_KEY, currentColor);
      renderLamp();
    });
  });

  renderLamp();
})();