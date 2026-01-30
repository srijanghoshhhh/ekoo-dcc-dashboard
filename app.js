

document.addEventListener("DOMContentLoaded", () => {

  
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");

  const loginForm   = document.getElementById("loginForm");
  const loginScreen = document.getElementById("loginScreen");
  const appShell    = document.getElementById("appShell");
  const loginError  = document.getElementById("loginError");
  const logoutBtn   = document.getElementById("logoutBtn");
  const demoFill    = document.getElementById("demoFill");

 
  function showRoute(route) {
    pages.forEach(page => {
      page.hidden = page.id !== `page-${route}`;
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.route === route
      );
    });

    const pageEl = document.getElementById(`page-${route}`);
    if (pageEl && pageEl.dataset.title) {
      document.title = `EKO — ${pageEl.dataset.title}`;
    }
  }

  function router() {
    const isLoggedIn = localStorage.getItem("eko-auth") === "true";
    if (!isLoggedIn) return;

    let route = location.hash.replace("#", "");
    if (!route) route = "dashboard";

    const pageExists = document.getElementById(`page-${route}`);
    if (!pageExists) {
      location.hash = "#dashboard";
      return;
    }

    showRoute(route);
  }

  
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const route = link.dataset.route;
      if (route) location.hash = `#${route}`;
    });
  });

  window.addEventListener("hashchange", router);

 
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const user = document.getElementById("loginUser").value.trim();
      const pass = document.getElementById("loginPass").value.trim();

      if (user === "admin" && pass === "admin") {
        localStorage.setItem("eko-auth", "true");

        loginScreen.style.display = "none";
        appShell.hidden = false;

        location.hash = "#dashboard";
        router();
      } else {
        loginError.textContent = "Invalid username or password";
      }
    });
  }

 
  if (demoFill) {
    demoFill.addEventListener("click", () => {
      document.getElementById("loginUser").value = "admin";
      document.getElementById("loginPass").value = "admin";
    });
  }


  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("eko-auth");

      appShell.hidden = true;
      loginScreen.style.display = "flex";
      location.hash = "";
      document.title = "EKO Admin";
    });
  }

 
  const isLoggedIn = localStorage.getItem("eko-auth") === "true";

  if (isLoggedIn) {
    loginScreen.style.display = "none";
    appShell.hidden = false;
    router();
  } else {
    appShell.hidden = true;
    loginScreen.style.display = "flex";
  }
});
