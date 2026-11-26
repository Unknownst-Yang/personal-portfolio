import type { PointerEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";

interface JellyPanelProps {
  children: ReactNode;
  className?: string;
  testId?: string;
}

/**
 * 果冻玻璃面板：指针位置只写入 CSS 变量，真正的位移交给 transform 和滤镜完成。
 * 使用 rAF 合并高频 pointermove，并避开触屏与 reduced-motion 环境。
 */
export function JellyPanel({ children, className = "", testId }: JellyPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const targetRef = useRef({ x: 50, y: 50 });

  useEffect(
    () => () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  function paint() {
    frameRef.current = 0;
    const panel = panelRef.current;
    if (!panel) return;

    const { x, y } = targetRef.current;
    panel.style.setProperty("--pointer-x", `${x}%`);
    panel.style.setProperty("--pointer-y", `${y}%`);
    panel.style.setProperty("--tilt-x", `${(0.5 - y / 100) * 5.5}deg`);
    panel.style.setProperty("--tilt-y", `${(x / 100 - 0.5) * 6.5}deg`);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };

    if (!frameRef.current) frameRef.current = requestAnimationFrame(paint);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div
      ref={panelRef}
      className={`jelly-panel ${className}`.trim()}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
