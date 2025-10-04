import PinterestModel from "../models/pinterestModel.js";
import PinterestView from "../views/pinterestView.js";
import { createComPort, sendMessage } from "../utils/messaging.js";

export default class PinterestController {
  constructor() {
    this.model = new PinterestModel();
    this.view = new PinterestView();
    this.ComPort = createComPort("pinterest", this.onMessageReceive.bind(this));
  }

  onMessageReceive(msg) {
    if (msg.Tag === "UpdatePinterest") {
      const pins = this.view.getAllPins();
      pins.forEach(pin => {
        sendMessage(this.ComPort, "PinterestTarget", "target", pin.href);
      });

    } else if (msg.Tag === "LikeFollow") {
      this.handleLikeFollow(msg.story);
    }
  }

  handleLikeFollow(story) {
    const randomPin = this.view.getRandomPin();
    if (!randomPin) return;

    randomPin.click();

    setTimeout(() => {
      const username = this.view.extractUsername();
      const img = this.view.extractImage();
      const url = window.location.href;

      const msgData = this.model.buildUserData(url, username, img);
      sendMessage(this.ComPort, "DonePinterestData", "User", msgData);

      if (story.StartPinterestFollow && story.FollowedPoolPinterestSize < story.MaxPinterestFollows) {
        this.view.clickFollow();
        sendMessage(this.ComPort, "DonePinterestFollow", "User", { url, username, img });
      }

      if (story.StartPinterestLike && story.LikedMediaPinterestSize < story.MaxPinterestLikes) {
        setTimeout(() => {
          this.view.clickLike();
          sendMessage(this.ComPort, "DonePinterestLike", "User", { url, username, img });
        }, 4000);
      }
    }, 5000);
  }
}
