(function () {
  const root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    const btn = document.querySelector('[data-action="toggle-theme"]');
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (e) {}
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      return;
    }
    setTheme("light");
  }

  function initNav() {
    const btn = document.querySelector('[data-action="toggle-nav"]');
    const nav = document.querySelector("[data-nav]");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function toast(title, message) {
    const el = document.querySelector("[data-toast]");
    if (!el) return;
    const t = el.querySelector("[data-toast-title]");
    const m = el.querySelector("[data-toast-message]");
    if (t) t.textContent = title;
    if (m) m.textContent = message;
    el.classList.add("show");
    clearTimeout(el.__t);
    el.__t = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function initThemeToggle() {
    const btn = document.querySelector('[data-action="toggle-theme"]');
    if (!btn) return;
    btn.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") || "dark";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  function initModal() {
    const modal = document.querySelector("[data-modal]");
    if (!modal) return;
    const closeBtns = modal.querySelectorAll('[data-action="close-modal"]');
    function close() {
      modal.setAttribute("aria-hidden", "true");
    }
    closeBtns.forEach((btn) => btn.addEventListener("click", close));
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    document.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", function () {
        const title = el.getAttribute("data-title") || "Detail";
        const desc = el.getAttribute("data-desc") || "—";
        const tag = el.getAttribute("data-tag") || "";
        const mt = modal.querySelector("[data-modal-title]");
        const md = modal.querySelector("[data-modal-desc]");
        const mk = modal.querySelector("[data-modal-tag]");
        if (mt) mt.textContent = title;
        if (md) md.textContent = desc;
        if (mk) mk.textContent = tag;
        modal.setAttribute("aria-hidden", "false");
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll("[data-accordion]").forEach((rootEl) => {
      rootEl.querySelectorAll("[data-acc-btn]").forEach((btn) => {
        btn.addEventListener("click", function () {
          const item = btn.closest("[data-acc-item]");
          if (!item) return;
          const open = item.getAttribute("data-open") === "true";
          item.setAttribute("data-open", open ? "false" : "true");
        });
      });
    });
  }

  function initAuthTabs() {
    const tabs = document.querySelectorAll("[data-auth-tab]");
    const panels = document.querySelectorAll("[data-auth-panel]");
    if (!tabs.length || !panels.length) return;

    function show(which) {
      tabs.forEach((t) => {
        t.setAttribute(
          "aria-pressed",
          t.getAttribute("data-auth-tab") === which ? "true" : "false"
        );
      });
      panels.forEach((p) => {
        p.style.display = p.getAttribute("data-auth-panel") === which ? "" : "none";
      });
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => show(t.getAttribute("data-auth-tab")));
    });
    show("login");

    document.querySelectorAll("form[data-auth-form]").forEach((form) => {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const kind = form.getAttribute("data-auth-form");
        toast(
          "Success",
          kind === "login"
            ? "Kamu berhasil login (demo)."
            : "Akun berhasil dibuat (demo)."
        );
        form.reset();
      });
    });
  }

  function initContactForm() {
    const form = document.querySelector("form[data-contact-form]");
    if (!form) return;
    const status = document.querySelector("[data-contact-status]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');

      const errs = [];
      if (!name || !name.value.trim()) errs.push("Nama wajib diisi.");
      if (!email || !/^\S+@\S+\.\S+$/.test(email.value.trim()))
        errs.push("Email tidak valid.");
      if (!message || message.value.trim().length < 10)
        errs.push("Pesan minimal 10 karakter.");

      if (status) {
        status.className = errs.length ? "error" : "success";
        status.textContent = errs.length
          ? errs[0]
          : "Pesan kamu sudah terkirim (demo).";
      }

      if (!errs.length) {
        toast("Message sent", "Tim kami akan membalas maksimal 1x24 jam.");
        form.reset();
      }
    });
  }

  initTheme();
  initNav();
  initThemeToggle();
  initModal();
  initAccordion();
  initAuthTabs();
  initContactForm();

  window.__toast = toast;
})();
