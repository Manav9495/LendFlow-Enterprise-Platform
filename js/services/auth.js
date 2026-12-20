/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Auth service: session in localStorage
   - Auth.getUser() / Auth.setUser(user) / Auth.logout()
   - Auth.requireAuth(): guard for app pages
   - Auth.requireGuest(): redirect signed-in users away from
     login / signup
   ============================================================ */

(function () {
  var KEY = "lendflow.session";

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch (error) {
      return null;
    }
  }

  function setUser(user) {
    localStorage.setItem(KEY, JSON.stringify(user));
  }

  function logout() {
    localStorage.removeItem(KEY);
    window.location.href = "login.html";
  }

  function requireAuth() {
    if (!getUser()) {
      window.location.replace("login.html");
    }
  }

  function requireGuest() {
    if (getUser()) {
      window.location.replace("index.html");
    }
  }

  function initials(name) {
    return (name || "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) { return part[0].toUpperCase(); })
      .join("");
  }

  window.Auth = {
    getUser: getUser,
    setUser: setUser,
    logout: logout,
    requireAuth: requireAuth,
    requireGuest: requireGuest,
    initials: initials
  };
})();
