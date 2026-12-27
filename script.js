// Show install prompt 
      let deferredPrompt;

const installPopup = document.getElementById("installPopup");
const installBtn = document.getElementById("installBtn");
const closeBtn = document.getElementById("closeBtn");

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installPopup.style.display = "flex";
});

installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;

    console.log("User choice:", outcome);

    deferredPrompt = null;
    installPopup.style.display = "none";
});

closeBtn.addEventListener("click", () => {
    installPopup.style.display = "none";
});

window.addEventListener("appinstalled", () => {
    installPopup.style.display = "none";
    console.log("App Installed");
});


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log("Service Worker Registered", registration);
      })
      .catch((error) => {
        console.log("Service Worker Registration Failed", error);
      });
  });
}



