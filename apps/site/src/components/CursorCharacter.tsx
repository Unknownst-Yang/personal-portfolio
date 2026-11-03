import { useEffect, useRef } from "react";

/**
 * 跟随鼠标的线稿角色
 * 身体用较软的弹簧（拖尾感），眼睛用更硬的弹簧（反应快），
 * 两层速度差是这类效果的灵魂。
 */
export function CursorCharacter() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    let frame = 0;
    let mouseX = 0;
    let mouseY = 0;

    function apply() {
      frame = 0;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (mouseX / w - 0.5) * 2;
      const ny = (mouseY / h - 0.5) * 2;
      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate3d(${nx * 26}px, ${ny * 20}px, 0)`;
      }
      if (eyeRef.current) {
        eyeRef.current.style.transform = `translate3d(${nx * 9}px, ${ny * 6}px, 0)`;
      }
    }

    function onMove(event: PointerEvent) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      // rAF 节流：避免高频 pointermove 造成掉帧
      if (!frame) frame = requestAnimationFrame(apply);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={bodyRef}
      aria-hidden
      className="pointer-events-none fixed right-8 bottom-8 z-30 hidden lg:block"
      style={{ transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <svg width="132" height="150" viewBox="0 0 132 150" fill="none" className="character-float">
        <title>跟随鼠标的线稿机器人</title>
        {/* 天线 */}
        <path d="M66 26V14" stroke="currentColor" strokeWidth="1.5" className="text-ice" />
        <circle cx="66" cy="11" r="3.5" className="fill-ice/80" />

        {/* 头 */}
        <rect
          x="22"
          y="26"
          width="88"
          height="70"
          rx="18"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-ink/25"
        />

        {/* 眼睛 */}
        <g ref={eyeRef} className="character-eyes">
          <circle cx="52" cy="58" r="7" className="fill-ice/90" />
          <circle cx="80" cy="58" r="7" className="fill-ice/90" />
        </g>

        {/* 嘴 */}
        <path
          d="M56 78H76"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-ink/30"
        />

        {/* 身体 */}
        <path
          d="M40 100h52l10 44H30z"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-ink/20"
        />
        <circle cx="66" cy="120" r="4" className="fill-ice/60" />
      </svg>
    </div>
  );
}
