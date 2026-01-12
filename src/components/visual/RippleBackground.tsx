import { useEffect, useRef, useCallback } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxRadius: number;
}

const RippleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationFrameRef = useRef<number>();
  const lastRippleTimeRef = useRef(0);

  const getThemeColor = useCallback(() => {
    const isDark = document.documentElement.classList.contains("dark");
    return isDark ? "255, 255, 255" : "58, 11, 82"; // white for dark, dark purple for light
  }, []);

  const createRipple = useCallback((x: number, y: number) => {
    const now = Date.now();
    if (now - lastRippleTimeRef.current < 50) return;
    lastRippleTimeRef.current = now;

    ripplesRef.current.push({
      x,
      y,
      radius: 0,
      alpha: 0.4,
      maxRadius: 150,
    });

    // Limit ripples to prevent performance issues
    if (ripplesRef.current.length > 15) {
      ripplesRef.current.shift();
    }
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const color = getThemeColor();

    // Update and draw ripples
    ripplesRef.current = ripplesRef.current.filter((ripple) => {
      ripple.radius += 3;
      ripple.alpha -= 0.008;

      if (ripple.alpha <= 0) return false;

      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${color}, ${ripple.alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner glow
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, ripple.radius * 0.8, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${color}, ${ripple.alpha * 0.5})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      return true;
    });

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [getThemeColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = document.documentElement.clientWidth;
      canvas.height = document.documentElement.clientHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      createRipple(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        createRipple(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [createRipple, animate]);

  return (
    <canvas
      ref={canvasRef}
      id="ripple-canvas"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    />
  );
};

export default RippleBackground;
