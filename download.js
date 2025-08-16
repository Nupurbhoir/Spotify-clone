// script.js
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector('.btn-green');
    const platform = navigator.platform.toLowerCase();
    if (platform.includes("win")) {
      btn.textContent = "Download for Windows";
    } else if (platform.includes("mac")) {
      btn.textContent = "Download for macOS";
    } else {
      btn.textContent = "Download for Your Device";
    }
  });
  