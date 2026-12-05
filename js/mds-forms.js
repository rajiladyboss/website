/*
 * Manidhi Digital Solutions – form handler
 *
 * Handles every <form class="mds-form"> on the page and sends it to Web3Forms.
 * Paste your Web3Forms access key below (https://web3forms.com).
 *
 * Markup expected inside each form:
 *   - named inputs (name="name", name="email", name="phone", name="message", ...)
 *   - one <button type="submit">
 * The hidden fields (access_key, subject, from_name, botcheck honeypot) and the
 * status box are added automatically.
 */
(function () {
  "use strict";

  var WEB3FORMS_ACCESS_KEY = "26d3d452-aa2f-4e3e-8a5e-3217d20c99b1";
  var ENDPOINT = "https://api.web3forms.com/submit";
  var WHATSAPP_URL = "https://wa.me/919080198927";
  // shared with the chat assistant (js/mds-bot.js) so the key lives in one place
  window.MDS_WEB3FORMS = { key: WEB3FORMS_ACCESS_KEY, endpoint: ENDPOINT };

  var SUCCESS_MESSAGE =
    "Thank you for contacting Manidhi Digital Solutions! We've received your enquiry and will review your requirements. " +
    "Our team will get back to you as soon as possible during business hours.";
  var ERROR_HTML =
    'Sorry, something went wrong. Please try again or message us on WhatsApp at ' +
    '<a href="' + WHATSAPP_URL + '" target="_blank" rel="noopener">+91 90801 98927</a>.';

  function addHidden(form, name, value) {
    var input = form.querySelector('input[name="' + name + '"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }
    input.value = value;
  }

  function addHoneypot(form) {
    if (form.querySelector('input[name="botcheck"]')) return;
    var trap = document.createElement("input");
    trap.type = "checkbox";
    trap.name = "botcheck";
    trap.className = "mds-honeypot";
    trap.tabIndex = -1;
    trap.setAttribute("autocomplete", "off");
    trap.setAttribute("aria-hidden", "true");
    form.appendChild(trap);
  }

  function statusBox(form) {
    var box = form.querySelector(".mds-form-status");
    if (!box) {
      box = document.createElement("div");
      box.className = "mds-form-status";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      box.hidden = true;
      form.appendChild(box);
    }
    return box;
  }

  function showStatus(form, type, html) {
    var box = statusBox(form);
    box.className = "mds-form-status " + (type === "success" ? "is-success" : "is-error");
    box.innerHTML = html;
    box.hidden = false;
  }

  function setBusy(button, busy) {
    if (!button) return;
    if (busy) {
      button.dataset.mdsLabel = button.innerHTML;
      button.disabled = true;
      button.textContent = "Sending…";
    } else {
      button.disabled = false;
      if (button.dataset.mdsLabel) button.innerHTML = button.dataset.mdsLabel;
    }
  }

  function init(form) {
    // script.js turns every <select> into a nice-select widget, which hides the
    // real control and breaks required-field validation. Keep form selects native.
    if (window.jQuery && window.jQuery.fn.niceSelect) {
      window.jQuery(form).find("select").niceSelect("destroy");
    }

    addHidden(form, "access_key", WEB3FORMS_ACCESS_KEY);
    addHidden(form, "subject", "New website enquiry – " + document.title);
    addHidden(form, "from_name", "MDS Website");
    addHoneypot(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var button = form.querySelector('[type="submit"]');
      var payload = {};
      new FormData(form).forEach(function (value, key) {
        payload[key] = value;
      });
      payload.botcheck = form.querySelector('input[name="botcheck"]').checked;
      // subject line says which form it came from, e.g. "Consultation request – Priya | MDS website"
      var kind = payload.form_type || "Website enquiry";
      payload.subject = kind + (payload.name ? " – " + payload.name : "") + " | MDS website";
      payload.page = window.location.href;

      setBusy(button, true);
      statusBox(form).hidden = true;

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || !data.success) throw new Error(data.message || "Request failed");
          });
        })
        .then(function () {
          form.reset();
          // a form can set its own thank-you text with data-success (e.g. the footer checklist form)
          showStatus(form, "success", form.getAttribute("data-success") || SUCCESS_MESSAGE);
        })
        .catch(function () {
          showStatus(form, "error", ERROR_HTML);
        })
        .then(function () {
          setBusy(button, false);
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form.mds-form"), init);
  });
})();
