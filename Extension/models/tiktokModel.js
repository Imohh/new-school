// tiktokModel.js
export default class TikTokModel {
  constructor() {
    this.sharedData = null;
    this.currentUser = null;
  }

  setSharedData(data) {
    this.sharedData = data;
  }

  buildUserData(url, username, img) {
    return {
      url,
      username,
      img,
      website: "none",
      twitter: "none",
      sales: 0,
      email: "none",
      connected: "none"
    };
  }
}
