export default class TwitterView {
  scrollTop(times) {
    if (times > 0) {
      window.scrollTo(0, document.body.scrollHeight);
      setTimeout(() => this.scrollTop(times - 1), 300);
    }
  }

  clickLikeButton(callback) {
    const links = document.getElementsByTagName("div");
    for (let div of links) {
      if (
        div.getAttribute("aria-label")?.includes("Like") &&
        div.getAttribute("data-testid") === "like"
      ) {
        div.click();
        if (callback) callback(div);
        break;
      }
    }
  }

  clickRetweetButton(callback) {
    const spans = document.getElementsByTagName("span");
    for (let span of spans) {
      if (span.innerText.includes("Retweet")) {
        span.click();
        if (callback) callback(span);
        break;
      }
    }
  }
}
