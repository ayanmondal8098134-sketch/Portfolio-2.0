import {useEffect, useRef, useState} from 'react';

interface InteractivePortraitCanvasProps {
  src: string;
  alt: string;
  className?: string;
}

interface PortraitTile {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  homeX: number;
  homeY: number;
  w: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  hue: number;
  colorEnergy: number;
}

export function InteractivePortraitCanvas({
  src,
  alt,
  className = '',
}: InteractivePortraitCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';

    let tiles: PortraitTile[] = [];
    let drawRect = {x: 0, y: 0, w: 0, h: 0};
    let canvasW = 0;
    let canvasH = 0;
    let dpr = 1;
    let rafId = 0;
    let isDisplaced = false;

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      active: false,
      lastMoveTime: 0,
    };

    const buildTiles = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      const displayW = Math.max(220, Math.round(rect.width));
      const padX = 28;
      const padTop = 28;
      const imgW = displayW - padX * 2;
      const imgH = Math.round(imgW * (img.naturalHeight / img.naturalWidth));

      canvasW = displayW;
      canvasH = imgH + padTop;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(canvasW * dpr);
      canvas.height = Math.floor(canvasH * dpr);
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawRect = {x: padX, y: padTop, w: imgW, h: imgH};

      // Offscreen alpha sampling canvas so transparent areas don't spawn empty tiles
      const offscreen = document.createElement('canvas');
      offscreen.width = imgW;
      offscreen.height = imgH;
      const octx = offscreen.getContext('2d');
      if (!octx) return;
      octx.drawImage(img, 0, 0, imgW, imgH);
      const pixelData = octx.getImageData(0, 0, imgW, imgH).data;

      const tileSize = Math.max(11, Math.round(imgW / 24));
      const nextTiles: PortraitTile[] = [];
      const scaleX = img.naturalWidth / imgW;
      const scaleY = img.naturalHeight / imgH;

      for (let py = 0; py < imgH; py += tileSize) {
        for (let px = 0; px < imgW; px += tileSize) {
          const w = Math.min(tileSize, imgW - px);
          const h = Math.min(tileSize, imgH - py);

          // Check center + 4 sample points for non-transparent pixels
          const samplePoints = [
            [px + Math.floor(w / 2), py + Math.floor(h / 2)],
            [px + 1, py + 1],
            [px + Math.max(0, w - 2), py + Math.max(0, h - 2)],
          ];

          let hasOpaquePixel = false;
          for (const [sxPt, syPt] of samplePoints) {
            const idx = (syPt * imgW + sxPt) * 4 + 3;
            if (pixelData[idx] > 24) {
              hasOpaquePixel = true;
              break;
            }
          }
          if (!hasOpaquePixel) continue;

          const homeX = padX + px;
          const homeY = padTop + py;
          const hue = ((px / imgW) * 240 + (py / imgH) * 140) % 360;

          nextTiles.push({
            sx: px * scaleX,
            sy: py * scaleY,
            sw: w * scaleX,
            sh: h * scaleY,
            homeX,
            homeY,
            w,
            h,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            angle: 0,
            va: 0,
            hue,
            colorEnergy: 0,
          });
        }
      }

      tiles = nextTiles;
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, canvasW, canvasH);

      if (!img.complete || tiles.length === 0) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const radius = Math.max(76, drawRect.w * 0.25);
      const pointerSpeedX = pointer.active ? Math.max(-18, Math.min(18, pointer.x - pointer.prevX)) : 0;
      const pointerSpeedY = pointer.active ? Math.max(-18, Math.min(18, pointer.y - pointer.prevY)) : 0;
      const recentlyMoved = pointer.active && now - pointer.lastMoveTime < 140;

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;

      let anyActive = false;

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const cx = t.x + t.w / 2;
        const cy = t.y + t.h / 2;

        if (recentlyMoved) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.001) {
            const strength = (1 - dist / radius);
            const push = strength * 7.5;
            t.vx += (dx / dist) * push + pointerSpeedX * strength * 0.42;
            t.vy += (dy / dist) * push + pointerSpeedY * strength * 0.42;
            t.va += ((dx - dy) / radius) * 0.12 * strength;
            t.colorEnergy = Math.min(1, t.colorEnergy + strength * 0.85);
            t.hue = (t.hue + strength * 14) % 360;
          }
        }

        // Spring physics back to home position
        const springK = 0.095;
        const damping = 0.81;

        t.vx = (t.vx + (t.homeX - t.x) * springK) * damping;
        t.vy = (t.vy + (t.homeY - t.y) * springK) * damping;
        t.va = (t.va + (0 - t.angle) * 0.11) * 0.78;

        t.x += t.vx;
        t.y += t.vy;
        t.angle += t.va;

        if (t.colorEnergy > 0.005) {
          t.colorEnergy *= 0.945;
        } else {
          t.colorEnergy = 0;
        }

        const moving =
          Math.abs(t.x - t.homeX) > 0.15 ||
          Math.abs(t.y - t.homeY) > 0.15 ||
          Math.abs(t.vx) > 0.08 ||
          Math.abs(t.vy) > 0.08 ||
          t.colorEnergy > 0.01;

        if (moving) {
          anyActive = true;
        }
      }

      isDisplaced = anyActive;

      if (!isDisplaced) {
        // Draw razor-sharp single portrait when reassembled at rest
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 16;
        ctx.drawImage(img, drawRect.x, drawRect.y, drawRect.w, drawRect.h);
        ctx.restore();
      } else {
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const hw = t.w / 2;
          const hh = t.h / 2;

          ctx.save();
          ctx.translate(t.x + hw, t.y + hh);
          ctx.rotate(t.angle);

          // Draw tile fragment
          ctx.drawImage(img, t.sx, t.sy, t.sw, t.sh, -hw, -hh, t.w + 0.6, t.h + 0.6);

          // Colorful prism tint & bright edge burst when disturbed
          if (t.colorEnergy > 0.01) {
            ctx.globalCompositeOperation = 'source-atop';
            ctx.fillStyle = `hsla(${Math.round(t.hue)}, 95%, 58%, ${(t.colorEnergy * 0.68).toFixed(3)})`;
            ctx.fillRect(-hw, -hh, t.w + 0.6, t.h + 0.6);

            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = `hsla(${Math.round((t.hue + 40) % 360)}, 100%, 72%, ${(t.colorEnergy * 0.85).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.strokeRect(-hw + 0.5, -hh + 0.5, Math.max(1, t.w - 1), Math.max(1, t.h - 1));
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    img.onload = () => {
      buildTiles();
      rafId = requestAnimationFrame(renderFrame);
    };

    img.onerror = () => {
      setFallbackMode(true);
    };

    img.src = src;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nextX = clientX - rect.left;
      const nextY = clientY - rect.top;
      if (!pointer.active) {
        pointer.prevX = nextX;
        pointer.prevY = nextY;
      }
      pointer.x = nextX;
      pointer.y = nextY;
      pointer.active = true;
      pointer.lastMoveTime = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      buildTiles();
    });
    resizeObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [src]);

  if (fallbackMode) {
    return (
      <div className={className}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="block h-auto w-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative select-none ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="block w-full cursor-crosshair touch-pan-y"
      />
    </div>
  );
}
