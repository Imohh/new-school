import { TwitterController } from "../controllers/twitterController.js";

let port;

function createComPort() {
  port = chrome.runtime.connect({ name: "twitter" });
  port.onMessage.addListener((msg) => {
    TwitterController.handleMessage(msg, port);
  });

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data.Tag === "SharedData") {
      console.log("SharedData received", event.data.SharedData);
    }
  });
}

document.addEventListener("DOMContentLoaded", createComPort);
