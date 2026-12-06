(() => {
  const key = "papers-summary-language";
  function setLanguage(value) {
    const language = value === "ko" ? "ko" : "en";
    document.documentElement.dataset.paperLanguage = language;
    document.querySelectorAll("[data-paper-choice]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.paperChoice === language));
    });
  }
  function restoreLanguage() {
    let preference;
    try { preference = localStorage.getItem(key); } catch {}
    setLanguage(preference);
  }
  restoreLanguage();
  window.addEventListener("pageshow", restoreLanguage);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restoreLanguage();
  });
  document.addEventListener("DOMContentLoaded", () => {
    setLanguage(document.documentElement.dataset.paperLanguage);
    document.querySelectorAll("[data-paper-choice]").forEach(button => {
      button.addEventListener("click", () => {
        setLanguage(button.dataset.paperChoice);
        try { localStorage.setItem(key, button.dataset.paperChoice); } catch {}
      });
    });
    const dialog = document.getElementById("paper-zoom");
    if (!dialog || !dialog.showModal) return;
    const pane = dialog.querySelector(".paper-zoom-image");
    const image = pane.querySelector("img");
    const size = dialog.querySelector("[data-zoom-size]");
    document.querySelectorAll("[data-zoom-figure]").forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        image.src = link.href;
        image.alt = link.querySelector("img").alt;
        pane.classList.remove("is-original");
        size.setAttribute("aria-pressed", "false");
        dialog.showModal();
        pane.scrollTo(0, 0);
      });
    });
    size.addEventListener("click", () => {
      size.setAttribute("aria-pressed", String(pane.classList.toggle("is-original")));
    });
    dialog.querySelector("[data-zoom-close]").addEventListener("click", () => dialog.close());
  });
})();
