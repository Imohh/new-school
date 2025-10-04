// controllers/TwitterController.js
import TwitterModel from "../models/TwitterModel.js";
import TwitterView from "../views/TwitterView.js";

export default class TwitterController {
  constructor() {
    this.model = new TwitterModel();
    this.view = new TwitterView();
    this.comPort = null;

    this.init();
  }

  init() {
    this.createComPort();
  }

  createComPort() {
    this.comPort = chrome.runtime.connect({ name: "twitter" });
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

  onMessageReceive(msg) {
    console.log("Message received:", msg);
    this.model.updateLastMsg(msg);

    switch (msg.Tag) {
      case "UpdateTwitter":
        console.log(msg.story);
        break;

      case "LikeFollow":
        this.startLikeFlow();
        break;
    }
  }

  startLikeFlow() {
    this.view.clickLikeButton((btn) => {
      const msgData = {
        url: window.location.href,
        username: "sampleUser",
        img: "sampleImg",
      };
      this.sendMessage("DoneTwitterLike", "User", msgData);

      // Retweet flow
      setTimeout(() => {
        this.view.clickRetweetButton(() => {
          this.sendMessage("DoneTwitterRetweet", "User", msgData);
        });
      }, 5000);
    });
  }
}
