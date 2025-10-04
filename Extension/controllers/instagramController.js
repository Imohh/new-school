import InstagramModel from "../models/instagramModel.js";
import InstagramView from "../views/instagramView.js";

export default class InstagramController {
  constructor() {
    this.model = new InstagramModel();
    this.view = new InstagramView(document);
  }

  initialize() {
    // maybe kick off initial scraping
    const username = this.view.getUsernameFromPage();
    const posts = this.view.getPostLinks();

    this.model.setUserData({ username });
    this.model.setPostList(posts);

    this.view.renderProfile({
      username,
      postList: posts
    });

    // If extension wants to send this data upward:
    chrome.runtime.sendMessage({ Tag: "IG_DATA", payload: this.model.toJSON() });
  }

  onMessageReceived(msg) {
    if (msg.Tag === "REQUEST_IG_DATA") {
      chrome.runtime.sendMessage({ Tag: "IG_DATA", payload: this.model.toJSON() });
    }
    // Other message types you handle here
  }
}
