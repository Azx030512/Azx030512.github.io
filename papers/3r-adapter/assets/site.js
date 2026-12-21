(() => {
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");

  menuButton?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Close" : "Menu";
  });

  navLinks?.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "Menu";
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => {
        item.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".result-panel").forEach((panel) => {
        panel.classList.remove("active");
      });
      tab.setAttribute("aria-selected", "true");
      document.getElementById(tab.getAttribute("aria-controls"))?.classList.add("active");
    });
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(button.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        button.textContent = "Copied";
        window.setTimeout(() => {
          button.textContent = "Copy";
        }, 1600);
      } catch {
        button.textContent = "Select";
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(target);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  });

  const modal = document.querySelector(".modal");
  const modalImage = modal?.querySelector("img");
  let lastTrigger = null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (modalImage) modalImage.src = "";
    lastTrigger?.focus();
  };

  document.querySelectorAll(".figure-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!modal || !modalImage) return;
      lastTrigger = trigger;
      modalImage.src = trigger.dataset.image;
      modalImage.alt = trigger.querySelector("img")?.alt || "Enlarged figure";
      modal.classList.add("open");
      document.body.classList.add("modal-open");
      modal.querySelector(".modal-close")?.focus();
    });
  });

  modal?.querySelector(".modal-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });

  if (window.location.hostname.endsWith("github.io")) {
    document.querySelectorAll(".code-link").forEach((link) => {
      link.href = "https://github.com/PKU-OV3-LAB/3R-Adapter";
    });
  }
})();
