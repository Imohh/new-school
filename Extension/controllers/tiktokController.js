import TikTokModel from "./tiktokModel.js";
import TikTokView from "./tiktokView.js";

export default class TikTokController {
  constructor() {
    this.model = new TikTokModel();
    this.view = new TikTokView();
    this.comPort = null;
  }

  init() {
    this.createComPort();
    console.log("TikTok extension setup!");
  }

  createComPort() {
    this.comPort = chrome.runtime.connect({ name: "tiktok" });
    this.comPort.onMessage.addListener(this.onMessageReceive.bind(this));
  }

  sendMessage(tag, msgTag, msg) {
    const sendObj = { Tag: tag, [msgTag]: msg };
    this.comPort.postMessage(sendObj);
  }

  onMessageReceive(msg) {
    if (msg.Tag === "LikeFollow") {
      this.handleLikeFollow(msg);
    }
  }

  handleLikeFollow(msg) {
    const videos = this.view.getVideos();
    if (videos.length) {
      const randomVid = videos[Math.floor(Math.random() * videos.length)];
      randomVid.click();

      setTimeout(() => {
        const username = window.location.href.split("/")[3];
        const url = window.location.href;
        const img = this.view.getUserAvatar();

        const userData = this.model.buildUserData(url, username, img);
        this.sendMessage("DoneTikTokData", "User", userData);

        if (msg.story.StartTikTokFollow) {
          this.view.clickFollowButton();
          this.sendMessage("DoneTikTokFollow", "User", { url, username, img });
        }

        if (msg.story.StartTikTokLike) {
          this.view.clickLikeButton();
          this.sendMessage("DoneTikTokLike", "User", { url, username, img });
        }
      }, 5000);
    }
  }
}
