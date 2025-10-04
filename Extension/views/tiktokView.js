export default class TikTokView {
  getVideos() {
    return Array.from(document.getElementsByTagName("a"))
      .filter(a => a.getAttribute("class")?.includes("video-feed-item"));
  }

  getUserAvatar() {
    const avatar = document.querySelector("a.user-avatar img");
    return avatar ? avatar.src : "https://instoo.com/logo.png";
  }

  clickFollowButton() {
    const btn = Array.from(document.getElementsByTagName("button"))
      .find(b => b.className.includes("follow") && !b.innerText.includes("Following"));
    if (btn) btn.click();
  }

  clickLikeButton() {
    const btn = Array.from(document.getElementsByTagName("div"))
      .find(d => d.className.includes("engagement-icon"));
    if (btn) btn.click();
  }
}
