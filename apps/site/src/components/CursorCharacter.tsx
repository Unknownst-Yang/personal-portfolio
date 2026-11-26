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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      if (reducedMotion.matches) return;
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
    <div ref={bodyRef} aria-hidden className="cursor-character">
      <svg
        width="132"
        height="150"
        viewBox="0 0 132 150"
        fill="none"
        className="character-float"
        aria-hidden="true"
        focusable="false"
      >
        {/* 天线 */}
        <path d="M66 26V14" stroke="rgba(255,255,255,0.62)" strokeWidth="1.4" />
        <circle cx="66" cy="11" r="3.5" fill="rgba(255,255,255,0.82)" />

        {/* 头 */}
        <rect
          x="22"
          y="26"
          width="88"
          height="70"
          rx="18"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.5"
          fill="rgba(255,255,255,0.035)"
        />

        {/* 眼睛 */}
        <g ref={eyeRef} className="character-eyes">
          <circle cx="52" cy="58" r="7" fill="rgba(255,255,255,0.88)" />
          <circle cx="80" cy="58" r="7" fill="rgba(255,255,255,0.88)" />
        </g>

        {/* 嘴 */}
        <path
          d="M56 78H76"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* 身体 */}
        <path
          d="M40 100h52l10 44H30z"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
          fill="rgba(255,255,255,0.02)"
        />
        <circle cx="66" cy="120" r="4" fill="rgba(255,255,255,0.64)" />
      </svg>
    </div>
  );
}
