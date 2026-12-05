/*
 * Manidhi Digital Solutions – guided chat assistant
 *
 * A step-by-step lead bot: asks what the visitor needs, follows up based on the
 * answer, collects budget / timing / contact details, then
 *   1. emails the summary through Web3Forms (key set in js/mds-forms.js), and
 *   2. offers "Continue on WhatsApp" with the answers pre-typed, plus "Book a call".
 *
 * No server, no fees. Edit the questions in FLOW below.
 * BOOKING_URL: swap in the cal.com / Calendly link once it exists.
 */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "919080198927";
  var BOOKING_URL = "https://cal.com/manidhidigitalsolutions/30min"; // opened as a pop-up by js/mds-cal.js
  var TEASER_DELAY = 7000;

  // ---- conversation ---------------------------------------------------------
  var SERVICES = [
    { v: "Social media marketing", next: "social" },
    { v: "Meta / Google Ads", next: "ads" },
    { v: "Lead generation", next: "leads" },
    { v: "Website / landing page", next: "web" },
    { v: "SEO & Google Business", next: "seo" },
    { v: "Video & content", next: "video" },
    { v: "Not sure – need advice", next: "unsure" }
  ];

  var FLOW = {
    service: { key: "Service", ask: "What would you like help with?", options: SERVICES },
    social: { key: "Social media today", ask: "Nice. Where are your social pages right now?",
      options: ["Posting regularly", "Active but inconsistent", "Starting fresh"], next: "business" },
    ads: { key: "Ads today", ask: "Are you running ads at the moment?",
      options: ["Yes, but results are poor", "Yes, and I want to scale", "Never run ads"], next: "business" },
    leads: { key: "Leads today", ask: "Where do most of your enquiries come from today?",
      options: ["Referrals / word of mouth", "Online, but low quality", "Hardly any enquiries"], next: "business" },
    web: { key: "Website need", ask: "What kind of website work is it?",
      options: ["Brand-new website", "Redesign my current site", "Landing page for ads"], next: "business" },
    seo: { key: "SEO goal", ask: "What matters most to you?",
      options: ["Show up on Google Maps", "Rank for my keywords", "Both"], next: "business" },
    video: { key: "Video need", ask: "What kind of video do you need?",
      options: ["Reels / short-form", "Brand or ad film", "Regular content shoots"], next: "business" },
    unsure: { key: "Biggest challenge", ask: "No problem – that's what we're here for. What's the biggest challenge right now?",
      options: ["Not enough enquiries", "Low brand visibility", "Leads don't convert", "Something else"], next: "business" },
    business: { key: "Business type", ask: "What type of business do you run?",
      options: ["Retail / shop", "Education / coaching", "Manufacturing / B2B", "Clinic / services", "Real estate", "Other"], next: "budget" },
    budget: { key: "Monthly budget", ask: "Roughly what monthly budget are you planning?",
      options: ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "Above ₹1,00,000", "Not sure yet"], next: "timeline" },
    timeline: { key: "Start", ask: "When would you like to start?",
      options: ["Right away", "Within a month", "Just exploring"], next: "name" },
    name: { key: "Name", ask: "Great – almost done. What's your name?", input: "text",
      placeholder: "Your name", autocomplete: "name", next: "phone" },
    phone: { key: "Phone", ask: function (a) { return "Thanks, " + firstName(a.Name) + "! Your phone / WhatsApp number?"; },
      input: "tel", placeholder: "10-digit mobile number", autocomplete: "tel", next: "city",
      validate: function (v) {
        var d = v.replace(/\D/g, "");
        if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
        return /^[6-9]\d{9}$/.test(d) ? null : "Please enter a valid 10-digit Indian mobile number.";
      } },
    city: { key: "City", ask: "And which city are you in?", input: "text", placeholder: "City",
      autocomplete: "address-level2", next: "summary", skippable: true }
  };

  // ---- helpers --------------------------------------------------------------
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function firstName(n) { return String(n || "").trim().split(/\s+/)[0] || "there"; }
  function store(get, k, v) {
    try {
      if (get) return window.sessionStorage.getItem(k);
      window.sessionStorage.setItem(k, v);
    } catch (e) { /* storage blocked – fine */ }
    return null;
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- icons (drawn here, no external assets) -----------------------------------
  var SPARK = '<path d="M16 6.5c.55 4.2 2.8 6.45 7 7-4.2.55-6.45 2.8-7 7-.55-4.2-2.8-6.45-7-7 4.2-.55 6.45-2.8 7-7z" fill="currentColor"/>' +
              '<path d="M23.5 19.5c.22 1.7 1.13 2.6 2.8 2.8-1.67.22-2.58 1.13-2.8 2.8-.22-1.67-1.13-2.58-2.8-2.8 1.67-.2 2.58-1.1 2.8-2.8z" fill="currentColor" opacity=".75"/>';
  var ICON_MARK = '<svg viewBox="6 5.5 21.5 21.5" width="100%" height="100%" aria-hidden="true" focusable="false">' + SPARK + '</svg>';
  // friendly AI robot (header avatar + teaser) – brand colours, no external image
  function robot(id) {
    return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6D6F3"/></linearGradient>' +
      '<radialGradient id="' + id + 'e"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#7DF4FF"/><stop offset="1" stop-color="#22C8E6"/></radialGradient></defs>' +
      '<line x1="24" y1="10" x2="24" y2="5.2" stroke="#F9D402" stroke-width="2" stroke-linecap="round"/>' +
      '<circle class="mds-bot-robot-tip" cx="24" cy="4.4" r="2.7" fill="#F9D402"/>' +
      '<rect x="5.5" y="20" width="4.5" height="10" rx="2.25" fill="#FF7AD0"/><rect x="38" y="20" width="4.5" height="10" rx="2.25" fill="#FF7AD0"/>' +
      '<rect x="9" y="10" width="30" height="29" rx="10" fill="url(#' + id + 'h)"/>' +
      '<rect x="12.5" y="16.5" width="23" height="13.5" rx="6.75" fill="#2B0042"/>' +
      '<g class="mds-bot-robot-eyes"><circle cx="19.2" cy="23.2" r="2.9" fill="url(#' + id + 'e)"/><circle cx="28.8" cy="23.2" r="2.9" fill="url(#' + id + 'e)"/></g>' +
      '<path d="M20.2 33.6c2.4 1.9 5.2 1.9 7.6 0" fill="none" stroke="#C2185B" stroke-width="1.9" stroke-linecap="round"/>' +
      '</svg>';
  }
  var ICON_LAUNCH = '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true" focusable="false">' +
    '<path d="M16 4.5C9.6 4.5 4.5 9.2 4.5 15c0 3.1 1.45 5.85 3.8 7.8l-.9 4.7 5-2.45c1.12.3 2.33.45 3.6.45 6.4 0 11.5-4.7 11.5-10.5S22.4 4.5 16 4.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path class="mds-bot-spark" d="M16 9.3c.42 3.15 2.1 4.83 5.25 5.25-3.15.42-4.83 2.1-5.25 5.25-.42-3.15-2.1-4.83-5.25-5.25 3.15-.42 4.83-2.1 5.25-5.25z"/></svg>';

  // ---- UI -------------------------------------------------------------------
  var root, panel, log, footer, launcher, teaser, answers, opened = false, busy = false;

  function build() {
    root = el("div", "mds-bot");
    root.innerHTML =
      '<div class="mds-bot-teaser" hidden><button type="button" class="mds-bot-teaser-close" aria-label="Dismiss">&times;</button>' +
      '<p><span class="mds-bot-teaser-mark mds-bot-robot" aria-hidden="true">' + robot("mdsrbt") + '</span><span>Not sure which service you need? I can help in under a minute.</span></p></div>' +
      '<section class="mds-bot-panel" role="dialog" aria-modal="false" aria-labelledby="mds-bot-title" hidden>' +
        '<header class="mds-bot-head">' +
          '<span class="mds-bot-avatar mds-bot-robot" aria-hidden="true">' + robot("mdsrbh") + '</span>' +
          '<div><h2 id="mds-bot-title">Growth Assistant</h2><p><span class="mds-bot-dot" aria-hidden="true"></span>Online &middot; replies in a few hours</p></div>' +
          '<button type="button" class="mds-bot-restart" aria-label="Start over" title="Start over"><i class="fal fa-redo" aria-hidden="true"></i></button>' +
          '<button type="button" class="mds-bot-close" aria-label="Close chat"><i class="fal fa-times" aria-hidden="true"></i></button>' +
        '</header>' +
        '<div class="mds-bot-log" role="log" aria-live="polite"></div>' +
        '<div class="mds-bot-foot"></div>' +
        '<p class="mds-bot-note"><i class="fal fa-lock" aria-hidden="true"></i> Your details go only to our team. No spam.</p>' +
      '</section>' +
      '<button type="button" class="mds-bot-launcher" aria-label="Chat with us" aria-expanded="false">' +
        '<span class="mds-bot-launcher-open" aria-hidden="true">' + ICON_LAUNCH + '</span>' +
        '<span class="mds-bot-launcher-close" aria-hidden="true"><i class="fal fa-times"></i></span>' +
      '</button>';
    document.body.appendChild(root);

    panel = root.querySelector(".mds-bot-panel");
    log = root.querySelector(".mds-bot-log");
    footer = root.querySelector(".mds-bot-foot");
    launcher = root.querySelector(".mds-bot-launcher");
    teaser = root.querySelector(".mds-bot-teaser");

    launcher.addEventListener("click", function () { opened ? close() : open(); });
    root.querySelector(".mds-bot-close").addEventListener("click", close);
    root.querySelector(".mds-bot-restart").addEventListener("click", start);
    teaser.querySelector("p").addEventListener("click", open);
    teaser.querySelector(".mds-bot-teaser-close").addEventListener("click", function () {
      teaser.hidden = true;
      store(false, "mdsBotTeaser", "1");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && opened) { close(); launcher.focus(); }
    });

    // the "need help?" bubble appears once per visit, after a pause and only once
    // the visitor has scrolled past the first screen (so it never covers the hero)
    if (!store(true, "mdsBotTeaser")) {
      var waited = false, scrolled = false;
      var maybeShow = function () {
        if (waited && scrolled && !opened && !store(true, "mdsBotTeaser")) teaser.hidden = false;
      };
      setTimeout(function () { waited = true; maybeShow(); }, TEASER_DELAY);
      var onScroll = function () {
        if (window.scrollY > window.innerHeight * 0.8) {
          scrolled = true;
          window.removeEventListener("scroll", onScroll);
          maybeShow();
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function open() {
    opened = true;
    root.classList.add("is-open");
    panel.hidden = false;
    teaser.hidden = true;
    store(false, "mdsBotTeaser", "1");
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", "Close chat");
    if (!log.childNodes.length) start();
    else focusFooter();
  }
  function close() {
    opened = false;
    root.classList.remove("is-open");
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", "Chat with us");
  }
  function focusFooter() {
    var f = footer.querySelector("input, button");
    if (f && window.innerWidth > 575) f.focus({ preventScroll: true });
  }
  function scroll() {
    log.scrollTop = log.scrollHeight;
    // the footer can change height after a render; settle on the newest message
    window.requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; });
  }

  function say(text, cb) {
    var last = log.lastElementChild;
    var first = !last || !last.classList.contains("mds-bot-msg--bot");
    var typing = el("div", "mds-bot-msg mds-bot-msg--bot mds-bot-typing" + (first ? " is-first" : ""));
    typing.innerHTML = "<span></span><span></span><span></span>";
    typing.setAttribute("aria-hidden", "true");
    log.appendChild(typing);
    scroll();
    busy = true;
    setTimeout(function () {
      typing.remove();
      var m = el("div", "mds-bot-msg mds-bot-msg--bot" + (first ? " is-first" : ""));
      if (typeof text === "string") m.textContent = text; else m.appendChild(text);
      log.appendChild(m);
      scroll();
      busy = false;
      if (cb) cb();
    }, reduceMotion ? 50 : 650);
  }
  function userSays(text) {
    log.appendChild(el("div", "mds-bot-msg mds-bot-msg--user", text));
    scroll();
  }

  // ---- steps ----------------------------------------------------------------
  function start() {
    answers = {};
    log.innerHTML = "";
    footer.innerHTML = "";
    say("Hi there 👋 I'm your growth assistant.", function () {
      say("Answer a few quick questions and our team will come back with the right plan for your business.", function () {
        step("service");
      });
    });
  }

  function step(id) {
    if (id === "summary") return summary();
    var s = FLOW[id];
    var q = typeof s.ask === "function" ? s.ask(answers) : s.ask;
    footer.innerHTML = "";
    say(q, function () { s.input ? renderInput(id, s) : renderOptions(id, s); });
  }

  function renderOptions(id, s) {
    var wrap = el("div", "mds-bot-options");
    s.options.forEach(function (o) {
      var label = typeof o === "string" ? o : o.v;
      var b = el("button", "mds-bot-opt", label);
      b.type = "button";
      b.addEventListener("click", function () {
        if (busy) return;
        answers[s.key] = label;
        userSays(label);
        footer.innerHTML = "";
        step(typeof o === "string" ? s.next : o.next);
      });
      wrap.appendChild(b);
    });
    footer.appendChild(wrap);
    scroll();
    focusFooter();
  }

  function renderInput(id, s) {
    var form = el("form", "mds-bot-input");
    var input = el("input");
    input.type = s.input;
    input.placeholder = s.placeholder || "";
    input.setAttribute("aria-label", s.placeholder || s.key);
    if (s.autocomplete) input.autocomplete = s.autocomplete;
    if (s.input === "tel") input.inputMode = "tel";
    input.maxLength = 80;
    var send = el("button", "mds-bot-send");
    send.type = "submit";
    send.setAttribute("aria-label", "Send");
    send.innerHTML = '<i class="fal fa-paper-plane" aria-hidden="true"></i>';
    var err = el("p", "mds-bot-err");
    err.setAttribute("role", "alert");
    form.appendChild(input);
    form.appendChild(send);
    footer.appendChild(form);
    footer.appendChild(err);
    if (s.skippable) {
      var skip = el("button", "mds-bot-skip", "Skip");
      skip.type = "button";
      skip.addEventListener("click", function () { userSays("Skip"); step(s.next); });
      footer.appendChild(skip);
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      var v = input.value.trim();
      if (!v) { err.textContent = "Please type an answer."; input.focus(); return; }
      var problem = s.validate ? s.validate(v) : null;
      if (problem) { err.textContent = problem; input.focus(); return; }
      answers[s.key] = v;
      userSays(v);
      step(s.next);
    });
    scroll();
    focusFooter();
  }

  function summaryText(sep) {
    return Object.keys(answers).map(function (k) { return k + ": " + answers[k]; }).join(sep);
  }

  function summary() {
    footer.innerHTML = "";
    var box = el("div", "mds-bot-summary");
    box.appendChild(el("strong", null, "Here's what I've got:"));
    var ul = el("ul");
    Object.keys(answers).forEach(function (k) {
      var li = el("li");
      li.appendChild(el("span", null, k));
      li.appendChild(el("b", null, answers[k]));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    say(box, function () {
      var wrap = el("div", "mds-bot-options mds-bot-options--final");
      var sendBtn = el("button", "mds-bot-cta", "Send my details");
      sendBtn.type = "button";
      sendBtn.addEventListener("click", function () {
        if (busy || sendBtn.disabled) return;
        userSays("Send my details");
        submit(sendBtn);
      });
      var redo = el("button", "mds-bot-opt", "Change answers");
      redo.type = "button";
      redo.addEventListener("click", start);
      wrap.appendChild(sendBtn);
      wrap.appendChild(redo);
      footer.appendChild(wrap);
      scroll();
      focusFooter();
    });
  }

  function whatsappLink() {
    var msg = "Hi Manidhi Digital Solutions! I'd like to discuss my requirement.\n\n" + summaryText("\n");
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function finalActions(sent) {
    footer.innerHTML = "";
    var wrap = el("div", "mds-bot-options mds-bot-options--final");
    var wa = el("a", "mds-bot-cta mds-bot-cta--wa");
    wa.href = whatsappLink();
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> ' + (sent ? "Continue on WhatsApp" : "Send on WhatsApp");
    var book = el("a", "mds-bot-opt", "Book a call");
    book.href = BOOKING_URL;
    wrap.appendChild(wa);
    wrap.appendChild(book);
    footer.appendChild(wrap);
    scroll();
  }

  function submit(btn) {
    var cfg = window.MDS_WEB3FORMS || {};
    var hasKey = cfg.key && cfg.key.indexOf("YOUR_") !== 0;
    if (!hasKey) {
      // no form key yet – hand the visitor straight to WhatsApp instead
      footer.innerHTML = "";
      say("Tap below to send these details to our team on WhatsApp – it's already typed out for you.", function () { finalActions(false); });
      return;
    }
    btn.disabled = true;
    btn.textContent = "Sending…";
    var payload = {
      access_key: cfg.key,
      subject: "Chat assistant lead – " + (answers.Name || "website visitor") + " (" + (answers.Service || "") + ")",
      from_name: "MDS Website Assistant",
      page: window.location.href,
      botcheck: false
    };
    Object.keys(answers).forEach(function (k) { payload[k] = answers[k]; });
    payload.name = answers.Name;
    payload.phone = answers.Phone;
    payload.message = summaryText("\n");

    fetch(cfg.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.success) throw new Error(); }); })
      .then(function () {
        footer.innerHTML = "";
        say("Thank you, " + firstName(answers.Name) + "! 🎉 Our team will call you within one business day.", function () {
          say("Want a faster reply? Continue on WhatsApp or pick a time for a call.", function () { finalActions(true); });
        });
      })
      .catch(function () {
        footer.innerHTML = "";
        say("Hmm, that didn't go through. You can send the same details on WhatsApp instead:", function () { finalActions(false); });
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
