import {useEffect, useRef} from 'react';

interface CodeRainCanvasProps {
  opacityClass?: string;
  fadeColor?: string;
}

const STREAM_PALETTE = [
  '#FF2E2E',
  '#EF4444',
  '#22D3EE',
  '#22C55E',
  '#FACC15',
  '#E879F9',
  '#3B82F6',
  '#FF4D6D',
];

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz{}[]<>/=+-*;';

export function CodeRainCanvas({
  opacityClass = 'opacity-45',
  fadeColor = 'rgba(12, 4, 5, 0.09)',
}: CodeRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fontSize = 18;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let colColors: string[] = [];
    let rafId = 0;
    let lastTime = 0;

    const initGrid = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.max(1, Math.floor(width / (fontSize * 1.15)));
      drops = Array.from({length: columns}, () => Math.floor(Math.random() * -40));
      speeds = Array.from({length: columns}, () => 0.65 + Math.random() * 0.75);
      colColors = Array.from(
        {length: columns},
        () => STREAM_PALETTE[Math.floor(Math.random() * STREAM_PALETTE.length)]
      );

      ctx.fillStyle = '#0A0405';
      ctx.fillRect(0, 0, width, height);
    };

    const drawFrame = () => {
      ctx.fillStyle = fadeColor;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < drops.length; i++) {
        const y = Math.floor(drops[i]) * fontSize;
        if (y >= -fontSize && y <= height + fontSize) {
          const char = CHARS[Math.floor(Math.random() * CHARS.length)];
          const x = i * (fontSize * 1.15);
          ctx.fillStyle = colColors[i];
          ctx.fillText(char, x, y);
        }

        drops[i] += speeds[i];
        if (drops[i] * fontSize > height && Math.random() > 0.965) {
          drops[i] = Math.floor(Math.random() * -18);
          colColors[i] = STREAM_PALETTE[Math.floor(Math.random() * STREAM_PALETTE.length)];
        }
      }
    };

    initGrid();

    if (prefersReduced) {
      for (let step = 0; step < 28; step++) {
        drawFrame();
      }
    } else {
      const tick = (now: number) => {
        if (now - lastTime >= 42) {
          drawFrame();
          lastTime = now;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      initGrid();
    });
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [fadeColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${opacityClass}`}
    />
  );
}
