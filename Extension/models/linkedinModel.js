export default class LinkedinUser {
  constructor({ username, email, twitter, website, birthday, connected, profile, img }) {
    this.username = username || "none";
    this.email = email || "none";
    this.twitter = twitter || "none";
    this.website = website || "none";
    this.birthday = birthday || "none";
    this.connected = connected || "none";
    this.profile = profile || "none";
    this.img = img || "https://instoo.com/logo.png";
  }
}
