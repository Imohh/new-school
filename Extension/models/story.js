export default class Story {
  constructor({ StartLinkedinLike = false, StartLinkedinFollow = false, target = "" }) {
    this.StartLinkedinLike = StartLinkedinLike;
    this.StartLinkedinFollow = StartLinkedinFollow;
    this.target = target;
  }
}
