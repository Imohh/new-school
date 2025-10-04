export default class InstagramView {
  constructor(rootElement) {
    this.root = rootElement;  // maybe a container, or `document`
  }

  getUsernameFromPage() {
    const elem = document.querySelector('header span.username');  // sample selector
    return elem ? elem.innerText : null;
  }

  getPostLinks() {
    const links = document.querySelectorAll('a[href*="/p/"]');
    return Array.from(links).map(a => a.href);
  }

  renderProfile(data) {
    // Render some overlay or UI
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.bottom = '10px';
    overlay.style.right = '10px';
    overlay.style.background = 'rgba(0,0,0,0.5)';
    overlay.style.color = 'white';
    overlay.innerText = `User: ${data.username}, Posts: ${data.postList.length}`;
    document.body.appendChild(overlay);
  }
}
