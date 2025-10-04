import PinterestController from "./controllers/pinterestController.js";

$(document).ready(() => {
  const controller = new PinterestController();
  console.log("Pinterest MVC Setup!");

  if (window.location.href.includes("videos")) {
    window.scrollTo(0, document.body.scrollHeight);
    controller.ComPort.postMessage({ Tag: "GetPinterest", target: "" });
  }
});
