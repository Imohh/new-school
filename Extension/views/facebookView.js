export default class FacebookView {
  scrollToBottom() {
    window.scrollTo(0, document.body.scrollHeight);
  }

  findAddFriendButtons() {
    return Array.from(document.getElementsByTagName("div"))
      .filter(div => div.getAttribute("aria-label")?.includes("Add Friend"));
  }

  clickRandomAddFriend() {
    const buttons = this.findAddFriendButtons();
    if (!buttons.length) return null;

    const randomIndex = Math.floor(Math.random() * buttons.length);
    const btn = buttons[randomIndex];
    btn.click();

    const msgData = {
      url: "https://facebook.com/" + btn.closest("a")?.getAttribute("href"),
      username: btn.closest("div")?.innerText,
      img: btn.closest("svg image")?.getAttribute("xlink:href")
    };

    return msgData;
  }
}
