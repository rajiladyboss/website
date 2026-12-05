/*
 * Manidhi Digital Solutions – client result chart (cumulative sales vs ad spend)
 * Draws an SVG line chart at the container's real width (re-drawn on resize) from
 * the figure's data-sales / data-spend attributes, with a hover/tap crosshair.
 * The day-by-day table inside the figure is the no-JS / screen-reader fallback.
 */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SALES = "#D63384", SPEND = "#6B2BA0", INK = "#2B0042", MUTED = "#7A6B85", GRID = "#EEE6F2";

  function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }
  function short(n) {
    if (n === 0) return "₹0";
    if (n >= 100000) return "₹" + (n / 100000).toFixed(n % 100000 ? 1 : 0) + "L";
    return "₹" + Math.round(n / 1000) + "k";
  }
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function draw(fig) {
    var sales = JSON.parse(fig.getAttribute("data-sales"));
    var spend = JSON.parse(fig.getAttribute("data-spend"));
    var plot = fig.querySelector(".mds-result-plot");
    var tip = fig.querySelector(".mds-result-tip");
    var W = plot.clientWidth;
    if (!W) return;
    var narrow = W < 560;
    var H = narrow ? 250 : 320;
    var m = { l: 46, r: narrow ? 12 : 118, t: 14, b: 30 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b, n = sales.length;
    var yMax = 200000;
    function X(i) { return m.l + (i / (n - 1)) * pw; }
    function Y(v) { return m.t + ph - (v / yMax) * ph; }

    plot.innerHTML = "";
    var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" }, plot);

    // grid + y labels
    [0, 50000, 100000, 150000, 200000].forEach(function (v) {
      el("line", { x1: m.l, x2: m.l + pw, y1: Y(v), y2: Y(v), stroke: v ? GRID : "#D9CCE2", "stroke-width": 1 }, svg);
      var t = el("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end", fill: MUTED, "font-size": 12 }, svg);
      t.textContent = short(v);
    });
    // x labels
    (narrow ? [0, Math.round((n - 1) / 2), n - 1] : [0, 9, 19, 29, n - 1]).forEach(function (i) {
      var t = el("text", { x: X(i), y: H - 8, "text-anchor": i === 0 ? "start" : i === n - 1 ? "end" : "middle", fill: MUTED, "font-size": 12 }, svg);
      t.textContent = "Day " + (i + 1);
    });

    function path(data) {
      return data.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join("");
    }
    // the gap between the two lines is the return – shade it lightly
    var gap = path(sales) + spend.slice().reverse().map(function (v, j) {
      var i = n - 1 - j; return "L" + X(i).toFixed(1) + "," + Y(v).toFixed(1);
    }).join("") + "Z";
    el("path", { d: gap, fill: SALES, "fill-opacity": 0.09 }, svg);
    el("path", { d: path(spend), fill: "none", stroke: SPEND, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
    el("path", { d: path(sales), fill: "none", stroke: SALES, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);

    // direct end labels (desktop) – text in ink, the dot carries the colour
    if (!narrow) {
      [[sales, SALES, "Sales"], [spend, SPEND, "Ad spend"]].forEach(function (s) {
        var y = Y(s[0][n - 1]);
        el("circle", { cx: X(n - 1), cy: y, r: 4.5, fill: s[1], stroke: "#fff", "stroke-width": 2 }, svg);
        var t1 = el("text", { x: X(n - 1) + 12, y: y - 3, fill: MUTED, "font-size": 12 }, svg);
        t1.textContent = s[2];
        var t2 = el("text", { x: X(n - 1) + 12, y: y + 13, fill: INK, "font-size": 14, "font-weight": 700 }, svg);
        t2.textContent = inr(s[0][n - 1]);
      });
    }

    // hover / tap crosshair
    var g = el("g", { visibility: "hidden" }, svg);
    var vline = el("line", { y1: m.t, y2: m.t + ph, stroke: "#B9A6C6", "stroke-width": 1, "stroke-dasharray": "3 3" }, g);
    var d1 = el("circle", { r: 5, fill: SALES, stroke: "#fff", "stroke-width": 2 }, g);
    var d2 = el("circle", { r: 5, fill: SPEND, stroke: "#fff", "stroke-width": 2 }, g);
    var hit = el("rect", { x: m.l, y: 0, width: pw, height: H, fill: "transparent" }, svg);
    function show(evt) {
      var r = svg.getBoundingClientRect();
      var i = Math.max(0, Math.min(n - 1, Math.round(((evt.clientX - r.left) - m.l) / pw * (n - 1))));
      var x = X(i);
      vline.setAttribute("x1", x); vline.setAttribute("x2", x);
      d1.setAttribute("cx", x); d1.setAttribute("cy", Y(sales[i]));
      d2.setAttribute("cx", x); d2.setAttribute("cy", Y(spend[i]));
      g.setAttribute("visibility", "visible");
      tip.innerHTML = "<b>Day " + (i + 1) + "</b>" +
        '<span><i style="background:' + SALES + '"></i>Sales <b>' + inr(sales[i]) + "</b></span>" +
        '<span><i style="background:' + SPEND + '"></i>Ad spend <b>' + inr(spend[i]) + "</b></span>" +
        "<em>" + (sales[i] / spend[i]).toFixed(1) + "x return so far</em>";
      tip.hidden = false;
      var tw = tip.offsetWidth, left = x + 14;
      if (left + tw > W) left = x - tw - 14;
      tip.style.left = Math.max(0, left) + "px";
      tip.style.top = Math.max(0, Y(sales[i]) - 10) + "px";
    }
    function hide() { g.setAttribute("visibility", "hidden"); tip.hidden = true; }
    hit.addEventListener("pointermove", show);
    hit.addEventListener("pointerdown", show);
    hit.addEventListener("pointerleave", hide);
  }

  function init() {
    var figs = document.querySelectorAll(".mds-result-chart[data-sales]");
    [].forEach.call(figs, function (fig) {
      fig.classList.add("is-js");
      draw(fig);
      var last = fig.clientWidth, t;
      window.addEventListener("resize", function () {
        clearTimeout(t);
        t = setTimeout(function () { if (fig.clientWidth !== last) { last = fig.clientWidth; draw(fig); } }, 150);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
