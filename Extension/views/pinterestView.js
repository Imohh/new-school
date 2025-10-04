export default class PinterestView {
  getAllPins() {
    return [...document.getElementsByTagName("a")].filter(a => 
      a.getAttribute("href")?.includes("/pin/")
    );
  }

  getRandomPin() {
    const pins = this.getAllPins();
    const randomIndex = Math.floor(Math.random() * pins.length);
    return pins[randomIndex];
  }

  extractUsername() {
    const profileDivs = document.querySelectorAll("div[data-test-id*='creator-profile-name']");
    return profileDivs.length ? profileDivs[0].innerText : null;
  }

  extractImage() {
    const imgs = [...document.getElementsByTagName("img")];
    const pinImg = imgs.find(img => img.src.includes("pinimg"));
    return pinImg ? pinImg.src : "https://instoo.com/logo.png";
  }

  clickFollow() {
    const buttons = [...document.getElementsByTagName("button")];
    const followBtn = buttons.find(btn => 
      btn.innerText.includes("Follow") && !btn.innerText.includes("Following")
    );
    if (followBtn) followBtn.click();
  }

  clickLike() {
    const engagementBtn = [...document.querySelectorAll("div.engagement-icon")][0];
    if (engagementBtn) engagementBtn.click();

    const reactionBtn = [...document.querySelectorAll("button[aria-label*='reaction']")][0];
    if (reactionBtn) reactionBtn.click();
  }
}
