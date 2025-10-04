export default class PinterestModel {
  constructor() {
    this.SharedData = null;
    this.account_dict = {};
    this.tag_dict = {};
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
