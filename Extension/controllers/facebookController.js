import FacebookModel from "../models/FacebookModel.js";
import FacebookView from "../views/FacebookView.js";

export default class FacebookController {
  constructor() {
    this.model = new FacebookModel();
    this.view = new FacebookView();
    this.comPort = null;

    this.init();
  }

  init() {
    this.createComPort();
    console.log("Facebook Controller Initialized");

    if (window.location.href.includes("tag")) {
      this.view.scrollToBottom();
    }
  }

  createComPort() {
    this.comPort = chrome.runtime.connect({ name: "facebook" });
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

  async startFollowFlow(times) {
    if (times <= 0) return;

    const delay = Math.floor(Math.random() * 30000) + 1000;
    setTimeout(() => {
      this.view.scrollToBottom();
      const msgData = this.view.clickRandomAddFriend();

      if (msgData) {
        this.sendMessage("DonefacebookFollow", "User", msgData);
      }

      this.startFollowFlow(times - 1);
    }, delay);
  }

  onMessageReceive(msg) {
    console.log("Message received:", msg);

    if (msg.Tag === "Updatefacebook") {
      console.log("Story update:", msg.story);
    } else if (msg.Tag === "LikeFollow") {
      this.view.scrollToBottom();

      if (
        msg.story.StartfacebookFollow &&
        msg.story.FollowedPoolfacebookSize < msg.story.MaxfacebookFollows
      ) {
        this.startFollowFlow(5);
      }
    }
  }
}
