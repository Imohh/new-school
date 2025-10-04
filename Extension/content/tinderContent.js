// content/tinderContent.js
import { TinderController } from "../controllers/tinderController.js";

let port;

function createComPort() {
  port = chrome.runtime.connect({ name: "tinder" });
  port.onMessage.addListener((msg) => TinderController.handleMessage(msg, port));

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data.Tag === "SharedData") {
      console.log("SharedData received", event.data.SharedData);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createComPort();
  console.log("Tinder content script setup complete!");

  if (window.location.href.includes("tag")) {
    window.scrollTo(0, document.body.scrollHeight);
    scrollTop(20);
  }
});

// Helper: infinite scroll
function scrollTop(starter) {
  if (starter > 0) {
    window.scrollTo(0, document.body.scrollHeight);
    setTimeout(() => scrollTop(starter - 1), 300);
  }
}
