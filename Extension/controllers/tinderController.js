import TinderModel from "../models/tinderModel.js";
import TinderView from "../views/tinderView.js";

export default class TinderController {
  constructor() {
    this.model = new TinderModel();
    this.view = new TinderView();
    this.comPort = null;

    this.init();
  }

  init() {
    this.createComPort();
    console.log("Tinder Controller Initialized");

    if (window.location.href.includes("tag")) {
      this.view.scrollToBottom();
      this.view.recursiveScroll(20);
    }
  }

  createComPort() {
    this.comPort = chrome.runtime.connect({ name: "tinder" });
    this.comPort.onMessage.addListener((msg) => this.onMessageReceive(msg));

    window.addEventListener("message", (event) => {
      if (event.source !== window) return;
      if (event.data.Tag === "SharedData") {
        this.model.setSharedData(event.data.SharedData);
      }
    });
  }

  sendMessage(tag, msgTag, msg) {
    const sendObj = { Tag: tag, [msgTag]: msg };
    this.comPort.postMessage(sendObj);
  }

  async handleLike() {
    const delay = 4000;
    setTimeout(() => {
      const userData = this.view.getCurrentUserData();
      if (!userData.username) return;

      if (this.view.clickLikeButton()) {
        this.sendMessage("DoneTinderLike", "User", userData);
      }

      // close popups after 5s
      setTimeout(() => {
        this.view.clickNoThanks();
      }, 5000);
    }, delay);
  }

  onMessageReceive(msg) {
    console.log("Message received:", msg);

    if (msg.Tag === "UpdateTinder") {
      console.log("Tinder update:", msg.story);
    } else if (msg.Tag === "LikeFollow") {
      if (
        msg.story.StartTinderLike &&
        msg.story.LikedMediaTinderSize < msg.story.MaxTinderLikes
      ) {
        this.handleLike();
      }
    }
  }
}
