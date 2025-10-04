import InstagramController from "./controllers/instagramController.js";

(() => {
  const controller = new InstagramController();
  controller.initialize();

  chrome.runtime.onMessage.addListener((msg) => {
    controller.onMessageReceived(msg);
  });
})();
