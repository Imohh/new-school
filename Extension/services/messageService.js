class MessageService {
  constructor(portName) {
    this.port = chrome.runtime.connect({ name: portName });
  }

  send(tag, msgTag, msg) {
    this.port.postMessage({ Tag: tag, [msgTag]: msg });
  }

  onMessage(callback) {
    this.port.onMessage.addListener(callback);
  }
}

export default new MessageService("linkedin");
