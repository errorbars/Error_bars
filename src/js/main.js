// Error Bars: mobile menu and theme menu. No libraries.
(function () {
  var root = document.documentElement;
  var STORAGE_KEY = "eb-theme";

  function onEscape(isOpen, close) {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) close(true);
    });
  }

  /* ---------- Equations wider than the screen: reachable by keyboard ---------- */
  var eqns = Array.prototype.slice.call(document.querySelectorAll(".prose eqn"));
  function markScrollable() {
    eqns.forEach(function (el) {
      if (el.scrollWidth > el.clientWidth + 1) {
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "group");
        el.setAttribute("aria-label", "Equation, scroll sideways to read it all");
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    });
  }
  if (eqns.length) {
    markScrollable();
    var resizeTimer;
    window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(markScrollable, 150); });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    var setMenu = function (open, returnFocus) {
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      if (!open && returnFocus) menuBtn.focus();
    };
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    onEscape(function () { return nav.classList.contains("is-open"); }, function (f) { setMenu(false, f); });
  }

  /* ---------- Contact form: inline errors, sends without leaving the page ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("[data-error-empty]"));
    var status = form.querySelector(".form__status");
    var submit = form.querySelector('button[type="submit"]');
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.noValidate = true;

    var showError = function (field, message) {
      var err = document.getElementById(field.id + "-error");
      if (message) {
        err.textContent = message;
        err.hidden = false;
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", err.id);
      } else {
        err.hidden = true;
        err.textContent = "";
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    };
    var problem = function (field) {
      var v = field.value.trim();
      if (!v) return field.getAttribute("data-error-empty");
      if (field.type === "email" && !emailOk.test(v)) return field.getAttribute("data-error-invalid");
      return "";
    };
    var setStatus = function (message, isError) {
      status.textContent = message;
      status.hidden = !message;
      status.classList.toggle("form__status--error", !!isError);
    };

    fields.forEach(function (f) {
      f.addEventListener("input", function () { if (f.getAttribute("aria-invalid")) showError(f, ""); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (f) {
        var p = problem(f);
        showError(f, p);
        if (p && !firstBad) firstBad = f;
      });
      if (firstBad) { firstBad.focus(); return; }

      var label = submit.textContent;
      submit.textContent = submit.getAttribute("data-label-busy");
      submit.setAttribute("aria-busy", "true");
      setStatus("", false);
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          setStatus("Message sent. We'll reply within a few days.", false);
        })
        .catch(function () {
          var mail = document.querySelector('.contact__info a[href^="mailto:"]');
          setStatus("Your message didn't send. Check your connection and try again" +
            (mail ? ", or email us at " + mail.textContent + "." : "."), true);
        })
        .then(function () {
          submit.textContent = label;
          submit.removeAttribute("aria-busy");
          status.setAttribute("tabindex", "-1");
          status.focus();
        });
    });
  }

  /* ---------- Theme menu ---------- */
  var themeBtn = document.querySelector(".theme-btn");
  var panel = document.getElementById("theme-panel");
  if (!themeBtn || !panel) return;

  var radios = Array.prototype.slice.call(panel.querySelectorAll('input[name="theme"]'));
  var nameSlot = themeBtn.querySelector("[data-theme-name]");
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");

  function current() { return root.getAttribute("data-theme"); }

  function sync() {
    radios.forEach(function (r) {
      r.checked = r.value === current();
      if (r.checked && nameSlot) nameSlot.textContent = r.getAttribute("data-name");
    });
  }

  function applyTheme(id, save) {
    if (id === current()) return;
    var swap = function () { root.setAttribute("data-theme", id); sync(); };
    if (document.startViewTransition && !(reduceMotion && reduceMotion.matches)) {
      document.startViewTransition(swap);
    } else {
      swap();
    }
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, id); } catch (e) {}
    }
  }

  function isOpen() { return panel.classList.contains("is-open"); }
  function setPanel(open, returnFocus) {
    panel.classList.toggle("is-open", open);
    themeBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      var checked = radios.filter(function (r) { return r.checked; })[0] || radios[0];
      checked.focus();
    } else if (returnFocus) {
      themeBtn.focus();
    }
  }

  themeBtn.hidden = false;
  sync();

  themeBtn.addEventListener("click", function () { setPanel(!isOpen()); });
  radios.forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) applyTheme(r.value, true); });
  });
  onEscape(isOpen, function (f) { setPanel(false, f); });
  document.addEventListener("pointerdown", function (e) {
    if (isOpen() && !panel.contains(e.target) && !themeBtn.contains(e.target)) setPanel(false);
  });
  panel.addEventListener("focusout", function (e) {
    if (isOpen() && e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== themeBtn) setPanel(false);
  });

  // With no saved choice, keep following the device's light or dark setting
  var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)");
  if (dark && dark.addEventListener) {
    dark.addEventListener("change", function (e) {
      var saved = null;
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (err) {}
      if (!saved) applyTheme(e.matches ? "cosmos" : "journal", false);
    });
  }
})();
