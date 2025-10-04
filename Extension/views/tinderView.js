export default class TinderView {
  scrollToBottom() {
    window.scrollTo(0, document.body.scrollHeight);
  }

  recursiveScroll(times) {
    if (times > 0) {
      this.scrollToBottom();
      setTimeout(() => this.recursiveScroll(times - 1), 300);
    }
  }

  getCurrentUserData() {
    let username = null;
    let img = null;

    const spans = document.getElementsByTagName("span");
    for (let s of spans) {
      if (s.getAttribute("itemprop") === "name") {
        username = s.innerText;
      }
    }

    const divs = document.getElementsByTagName("div");
    for (let d of divs) {
      if (d.getAttribute("aria-label") === username && d.getAttribute("style")) {
        img = d.getAttribute("style").split('"')[1];
      }
    }

    return { url: "tinder.com", username, img };
  }

  clickLikeButton() {
    const buttons = document.getElementsByTagName("button");
    for (let btn of buttons) {
      if (btn.innerHTML.includes("Like") && !btn.innerHTML.includes("Super Like")) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  clickNoThanks() {
    const buttons = document.getElementsByTagName("button");
    for (let btn of buttons) {
      if (btn.innerText.includes("NO THANKS")) {
        btn.click();
        return true;
      }
    }
    return false;
  }
}
