import LinkedinUser from "../models/linkedinUser.js";
import Story from "../models/story.js";
import LinkedinView from "../views/linkedinView.js";
import messageService from "../services/messageService.js";

class LinkedinController {
  constructor() {
    this.completed = [];
    this.story = {};
    this.target = "";
  }

  startListening() {
    messageService.onMessage(msg => {
      if (msg.Tag === "LikeFollow") {
        this.story = new Story(msg.story);
        this.target = this.story.target;
        this.scrollLike(10);
      }
    });
  }

  scrollLike(num) {
    LinkedinView.scrollDown();

    let links = document.querySelectorAll("span.entity-result__title-text a");
    for (let link of links) {
      if (!this.completed.includes(link.href)) {
        this.completed.push(link.href);
        link.click();

        setTimeout(() => {
          if (this.story.StartLinkedinFollow) {
            if (LinkedinView.clickConnectButton()) {
              setTimeout(() => LinkedinView.clickSendNow(), 2000);

              let userData = new LinkedinUser({
                ...LinkedinView.extractContactInfo(),
                target: this.target
              });

              messageService.send("DoneLinkedinFollow", "User", userData);
            }
          }
        }, 3000);

        break; // process one at a time
      }
    }
  }
}

export default new LinkedinController();
  