import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

interface PulsePacket {
  fromIdx: number;
  toIdx: number;
  t: number;
  speed: number;
  color: string;
}

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999 };
    const particles: Particle[] = [];
    const pulses: PulsePacket[] = [];

    const COLORS = ['#FFA600', '#FD6B31', '#22C7D6', '#E6F8F9', '#60A5FA'];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-seed particle network sized proportionally to viewport
      particles.length = 0;
      const targetCount = Math.min(Math.max(Math.floor((width * height) / 18500), 34), 86);
      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.34,
          radius: Math.random() * 2.1 + 1.1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: Math.random() * 0.55 + 0.35,
        });
      }
      pulses.length = 0;
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    let time = 0;

    const drawCarrierWaves = (t: number) => {
      const waveConfigs = [
        { amp: 28, freq: 0.0042, speed: 0.008, color: 'rgba(34, 199, 214, 0.14)', yRatio: 0.72 },
        { amp: 36, freq: 0.0031, speed: -0.006, color: 'rgba(253, 107, 49, 0.13)', yRatio: 0.78 },
        { amp: 22, freq: 0.0055, speed: 0.011, color: 'rgba(255, 166, 0, 0.11)', yRatio: 0.84 },
      ];

      for (const w of waveConfigs) {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.4;
        const baseY = height * w.yRatio;
        for (let x = 0; x <= width; x += 10) {
          const y =
            baseY +
            Math.sin(x * w.freq + t * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.45 - t * w.speed * 0.7) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // Ambient RF/optical carrier waves at lower horizon
      drawCarrierWaves(time);

      const linkDist = width < 768 ? 115 : 155;

      // Update particle positions
      if (!prefersReduced) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          // Subtle gentle mouse attraction
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            p.x += (dx / dist) * 0.25;
            p.y += (dy / dist) * 0.25;
          }
        }
      }

      // Draw network edges
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              (i + j) % 5 === 0
                ? `rgba(253, 107, 49, ${strength * 0.34})`
                : `rgba(77, 208, 225, ${strength * 0.24})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();

            // Occasionally spawn signal pulse packet along an active edge
            if (!prefersReduced && pulses.length < 18 && Math.random() < 0.00055) {
              pulses.push({
                fromIdx: i,
                toIdx: j,
                t: 0,
                speed: 0.012 + Math.random() * 0.012,
                color: Math.random() > 0.45 ? '#FFA600' : '#22C7D6',
              });
            }
          }
        }

        // Cursor glow edge
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 190) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 166, 0, ${(1 - mdist / 190) * 0.42})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw traveling optical signal packets
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pkt = pulses[k];
        const a = particles[pkt.fromIdx];
        const b = particles[pkt.toIdx];
        if (!a || !b) {
          pulses.splice(k, 1);
          continue;
        }
        pkt.t += pkt.speed;
        if (pkt.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const px = a.x + (b.x - a.x) * pkt.t;
        const py = a.y + (b.y - a.y) * pkt.t;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw glowing nodes
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
