'use client';

import React, { useRef, useEffect } from 'react';

interface TechGridBackgroundProps {
  className?: string;
}

export function TechGridBackground({
  className = 'absolute inset-0 pointer-events-none overflow-hidden',
}: TechGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const SPACING = 20; // Distance between dots in px (tighter pitch for more dots across section)
    const BASE_RADIUS = 1.1; // Normal resting dot radius
    const MAX_ZOOM = 1.05; // Extra radius added on hover (total max ~2.15px, subtle zoom)
    const INTERACTION_RADIUS = 130; // Hover influence radius in px

    const targetMouse = { x: -9999, y: -9999, active: false };
    const currentMouse = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    resize();

    let isTouching = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40) {
        targetMouse.x = x;
        targetMouse.y = y;
        targetMouse.active = true;
      } else {
        targetMouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      targetMouse.active = false;
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        isTouching = true;
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;

        if (x >= -60 && x <= rect.width + 60 && y >= -60 && y <= rect.height + 60) {
          targetMouse.x = x;
          targetMouse.y = y;
          targetMouse.active = true;
        }
      }
    };

    const handleTouchEnd = () => {
      isTouching = false;
      // Allow the zoom to gracefully persist or fade after finger lifts
      setTimeout(() => {
        if (!isTouching) {
          targetMouse.active = false;
        }
      }, 900);
    };

    // Device orientation (physically moving / tilting phone)
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isTouching) return; // Touch interaction takes precedence

      if (e.gamma !== null && e.beta !== null) {
        const rect = canvas.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        // Gamma: phone left/right tilt (-30 to +30 deg)
        // Beta: phone forward/backward tilt (typical holding angle 25 to 65 deg)
        const clampedGamma = Math.max(-30, Math.min(30, e.gamma));
        const clampedBeta = Math.max(25, Math.min(65, e.beta));

        const normX = (clampedGamma + 30) / 60; // 0 to 1
        const normY = (clampedBeta - 25) / 40;  // 0 to 1

        targetMouse.x = normX * rect.width;
        targetMouse.y = normY * rect.height;
        targetMouse.active = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    window.addEventListener('resize', resize);

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const render = () => {
      // Smoothly interpolate current mouse position toward target for fluid motion
      if (targetMouse.active) {
        if (currentMouse.x === -9999) {
          currentMouse.x = targetMouse.x;
          currentMouse.y = targetMouse.y;
        } else {
          currentMouse.x += (targetMouse.x - currentMouse.x) * 0.18;
          currentMouse.y += (targetMouse.y - currentMouse.y) * 0.18;
        }
        currentMouse.active = true;
      } else {
        // Smoothly fade out when cursor leaves
        if (currentMouse.active) {
          currentMouse.x += (targetMouse.x - currentMouse.x) * 0.1;
          currentMouse.y += (targetMouse.y - currentMouse.y) * 0.1;
          if (
            Math.abs(targetMouse.x - currentMouse.x) < 1 &&
            Math.abs(targetMouse.y - currentMouse.y) < 1
          ) {
            currentMouse.active = false;
          }
        }
      }

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      // Draw interactive grid dots
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const dotX = c * SPACING;
          const dotY = r * SPACING;

          let radius = BASE_RADIUS;
          let color = 'rgba(156, 163, 175, 0.45)'; // Clean neutral gray

          if (currentMouse.active) {
            const dist = Math.hypot(dotX - currentMouse.x, dotY - currentMouse.y);

            if (dist < INTERACTION_RADIUS) {
              const progress = 1 - dist / INTERACTION_RADIUS;
              // Smooth sine easing for gentle magnifying feel
              const eased = Math.sin((progress * Math.PI) / 2);

              radius = BASE_RADIUS + eased * MAX_ZOOM;

              // Retain standard gray color with subtle opacity boost
              const alpha = (0.45 + eased * 0.40).toFixed(3);
              color = `rgba(107, 114, 128, ${alpha})`; // Neutral gray
            }
          }

          ctx.beginPath();
          ctx.arc(dotX, dotY, radius, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchend', handleTouchEnd);
      if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
      window.removeEventListener('resize', resize);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className={className} aria-hidden="true">
      {/* 1. Soft Top Spotlight Glow (Subtle neutral gray ambient lighting) */}
      <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[740px] max-w-[95vw] h-[360px] bg-gradient-to-b from-gray-200/50 via-gray-100/30 to-transparent blur-3xl rounded-full pointer-events-none" />

      {/* 2. Top Hairline Accent Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-gray-300/40 to-transparent" />

      {/* 3. Interactive Precision Dot-Grid Canvas across Full Section */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 90%, transparent 100%)',
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* 4. Subtle Coordinate Crosshair Accents */}
      <div className="hidden sm:block absolute top-12 left-12 text-gray-300 text-xs font-mono select-none opacity-40">
        +
      </div>
      <div className="hidden sm:block absolute top-12 right-12 text-gray-300 text-xs font-mono select-none opacity-40">
        +
      </div>
      <div className="hidden sm:block absolute bottom-12 left-1/4 text-gray-300 text-xs font-mono select-none opacity-30">
        +
      </div>
      <div className="hidden sm:block absolute bottom-12 right-1/4 text-gray-300 text-xs font-mono select-none opacity-30">
        +
      </div>
    </div>
  );
}

export default TechGridBackground;
