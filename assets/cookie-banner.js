(() => {
  const banner = document.querySelector(".cookie-banner");
  if (!banner) return;

  const consentKey = "plumixo-cookie-consent";
  const savedChoice = localStorage.getItem(consentKey);

  if (savedChoice === "necessary" || savedChoice === "all") {
    banner.hidden = true;
  }

  document.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.setItem(consentKey, button.dataset.cookieChoice);
      banner.hidden = true;
    });
  });

  document.querySelectorAll('a[href="#cookie-banner"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      banner.hidden = false;
      banner.scrollIntoView({ block: "nearest" });
    });
  });
})();
