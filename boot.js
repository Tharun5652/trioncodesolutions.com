/*
 * Runs before the page paints:
 *  - applies the visitor's saved theme / accent colour (no flash of the wrong theme)
 *  - marks phones, tablets and low-power devices as "lite" so the heaviest
 *    visual effects (large blurs, particle canvas) are switched off for them
 */
(function () {
  var d = document.documentElement;
  // The admin panel has its own loading state, so the website's intro must not
  // cover it (nothing on /admin would ever remove it).
  try {
    if (/^\/admin(\/|$)/.test(location.pathname)) d.className += " on-admin";
  } catch (e) {}
  try {
    var theme = localStorage.getItem("tc-theme");
    if (theme === "light" || theme === "dark") d.setAttribute("data-theme", theme);
    var accent = localStorage.getItem("tc-accent");
    if (accent && /^#[0-9a-fA-F]{6}$/.test(accent)) d.style.setProperty("--accent", accent);
  } catch (e) {}
  try {
    var mq = window.matchMedia;
    var nav = navigator;
    var lite =
      mq("(pointer: coarse)").matches ||
      mq("(max-width: 900px)").matches ||
      (nav.deviceMemory && nav.deviceMemory <= 4) ||
      (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4) ||
      (nav.connection && nav.connection.saveData);
    if (lite) d.className += " lite";
  } catch (e) {}
})();
