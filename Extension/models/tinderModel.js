export default class TinderModel {
  constructor() {
    this.sharedData = null;
    this.currentUser = null;
    this.lastUsername = "";
  }

  setSharedData(data) {
    this.sharedData = data;
  }

  getSharedData() {
    return this.sharedData;
  }
}
