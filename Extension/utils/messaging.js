export function createComPort(name, onMessage) {
  const ComPort = chrome.runtime.connect({ name });
  ComPort.onMessage.addListener(onMessage);
  return ComPort;
}

export function sendMessage(ComPort, tag, msgTag, msg) {
  const sendObj = { Tag: tag };
  sendObj[msgTag] = msg;
  ComPort.postMessage(sendObj);
}
