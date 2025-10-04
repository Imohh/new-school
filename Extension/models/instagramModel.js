export default class InstagramModel {
  constructor() {
    this.userData = {};        // e.g. profile info, stats
    this.postList = [];        // posts scraped
    this.sharedData = null;
  }

  setUserData(data) {
    this.userData = data;
  }

  setPostList(posts) {
    this.postList = posts;
  }

  setSharedData(data) {
    this.sharedData = data;
  }

  toJSON() {
    return {
      userData: this.userData,
      postList: this.postList
    };
  }
}
