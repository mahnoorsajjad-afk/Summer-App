let deferredInstallPrompt = null;

window.addEventListener("load", () => {
  const loader = document.getElementById("pwa-loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hide"), 650);
    setTimeout(() => loader.remove(), 1200);
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;

  const banner = document.getElementById("install-banner");
  if (banner && !localStorage.getItem("summer-app-install-dismissed")) {
    banner.hidden = false;
  }
});

document.addEventListener("click", async (event) => {
  if (event.target?.id === "install-app-button" && deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    const banner = document.getElementById("install-banner");
    if (banner) banner.hidden = true;
  }

  if (event.target?.id === "dismiss-install-button") {
    localStorage.setItem("summer-app-install-dismissed", "true");
    const banner = document.getElementById("install-banner");
    if (banner) banner.hidden = true;
  }
});

window.addEventListener("appinstalled", () => {
  const banner = document.getElementById("install-banner");
  if (banner) banner.hidden = true;
});