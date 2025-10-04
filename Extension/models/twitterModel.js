export const TwitterModel = {
  lastMsg: null,
  sharedData: null,

  setLastMsg(msg) {
    this.lastMsg = msg;
  },

  getLastMsg() {
    return this.lastMsg;
  },

  setSharedData(data) {
    this.sharedData = data;
  },

  getSharedData() {
    return this.sharedData;
  }
};
