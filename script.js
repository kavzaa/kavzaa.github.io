const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
menuToggle.hidden = false;

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-wrap")) closeMenu();
});
window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

// Scroll explicitly so returning home also works when #top is already in the URL.
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    closeMenu();
    document.querySelector(".brand").focus({ preventScroll: true });
    history.replaceState(null, "", "#top");
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  });
});

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        sectionLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`)
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-15% 0px -65% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((section) => observer.observe(section));
}

document.querySelector("#year").textContent = new Date().getFullYear();
const copyButton = document.querySelector("#copy-email");
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  let copyTimer;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("kaviyasenthu2056@gmail.com");
      copyButton.textContent = "Copied!";
      document.querySelector("#copy-status").textContent =
        "Email address copied to clipboard.";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyButton.textContent = "Copy";
      }, 2500);
    } catch {
      document.querySelector("#copy-status").textContent =
        "Unable to copy. You can select the email address or use the Say hello link.";
    }
  });
}
