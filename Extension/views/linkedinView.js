export default class LinkedinView {
  static scrollDown(px = 300) {
    window.scrollBy(0, px);
  }

  static clickConnectButton() {
    const buttons = document.querySelectorAll("button");
    for (let btn of buttons) {
      if (btn.getAttribute("aria-label")?.includes("Connect")) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  static clickSendNow() {
    const buttons = document.querySelectorAll("button");
    for (let btn of buttons) {
      if (btn.getAttribute("aria-label")?.includes("Send now")) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  static extractContactInfo() {
    let user = {};
    document.querySelectorAll("section").forEach(section => {
      if (section.className.includes("vanity")) user.profile = section.innerText;
      if (section.className.includes("email")) user.email = section.innerText;
      if (section.className.includes("birthday")) user.birthday = section.innerText;
      if (section.className.includes("connected")) user.connected = section.innerText;
      if (section.className.includes("twitter")) user.twitter = section.innerText;
      if (section.className.includes("website")) user.website = section.innerText;
    });
    return user;
  }
}
