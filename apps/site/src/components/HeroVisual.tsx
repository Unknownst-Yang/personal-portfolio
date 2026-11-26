import { JellyPanel } from "./JellyPanel";

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orbit hero-orbit--outer" />
      <div className="hero-orbit hero-orbit--inner" />

      <JellyPanel className="hero-glass hero-glass--back">
        <span>INTERFACE</span>
        <strong>CLARITY</strong>
        <small>structure / rhythm / detail</small>
      </JellyPanel>

      <JellyPanel className="hero-glass hero-glass--front">
        <span>SYSTEMS</span>
        <strong>01—04</strong>
        <small>information before decoration</small>
      </JellyPanel>

      <div className="hero-jelly-core">
        <span className="jelly-highlight" />
        <span className="jelly-shadow" />
      </div>

      <div className="hero-coordinate hero-coordinate--top">37° 48′ N</div>
      <div className="hero-coordinate hero-coordinate--bottom">FRONT / END</div>
    </div>
  );
}
