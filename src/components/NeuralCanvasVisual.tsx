import { useEffect, useRef } from 'react';

interface NodePoint {
  theta: number;
  phi: number;
  baseRadius: number;
  size: number;
  hue: 'indigo' | 'cyan' | 'purple' | 'gold';
}

/**
 * Sophisticated interactive AI neural network sphere visual rendered on HTML5 Canvas.
 * Respects prefers-reduced-motion and renders cleanly without decorative telemetry clutter.
 */
export function NeuralCanvasVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let rotation = 0;

    // Generate deterministic Fibonacci sphere nodes for clean geometric structure
    const nodeCount = 54;
    const nodes: NodePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const hues: NodePoint['hue'][] = ['cyan', 'indigo', 'purple', 'gold'];

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const phi = Math.acos(y);
      const theta = goldenAngle * i;
      nodes.push({
        theta,
        phi,
        baseRadius: i % 5 === 0 ? 1.04 : 0.92,
        size: i % 6 === 0 ? 3.2 : 2.1,
        hue: hues[i % hues.length],
      });
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(320, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const colorMap: Record<NodePoint['hue'], string> = {
      cyan: '34, 211, 238',
      indigo: '99, 102, 241',
      purple: '168, 85, 247',
      gold: '212, 168, 67',
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.34;

      ctx.clearRect(0, 0, width, height);

      // Ambient central core glow
      const radial = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
      radial.addColorStop(0, 'rgba(99, 102, 241, 0.24)');
      radial.addColorStop(0.45, 'rgba(34, 211, 238, 0.08)');
      radial.addColorStop(0.75, 'rgba(168, 85, 247, 0.05)');
      radial.addColorStop(1, 'rgba(8, 11, 24, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      for (let ring = 0; ring < 3; ring++) {
        ctx.save();
        ctx.rotate(ring * 0.95 + rotation * (ring % 2 === 0 ? 0.35 : -0.25));
        ctx.scale(1, 0.38 + ring * 0.12);
        ctx.beginPath();
        ctx.arc(0, 0, radius * (1.08 + ring * 0.11), 0, Math.PI * 2);
        ctx.strokeStyle =
          ring === 1 ? 'rgba(34, 211, 238, 0.22)' : 'rgba(99, 102, 241, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Project 3D sphere nodes
      const projected = nodes.map((n) => {
        const t = n.theta + rotation;
        const x3d = Math.sin(n.phi) * Math.cos(t) * radius * n.baseRadius;
        const y3d = Math.cos(n.phi) * radius * n.baseRadius;
        const z3d = Math.sin(n.phi) * Math.sin(t) * radius * n.baseRadius;

        const tilt = 0.28;
        const yTilted = y3d * Math.cos(tilt) - z3d * Math.sin(tilt);
        const zTilted = y3d * Math.sin(tilt) + z3d * Math.cos(tilt);

        const perspective = 600 / (600 - zTilted);
        return {
          x: cx + x3d * perspective,
          y: cy + yTilted * perspective,
          z: zTilted,
          scale: perspective,
          node: n,
        };
      });

      // Connect nearby neural nodes
      const maxDist = radius * 0.62;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const depthAlpha = ((a.z + b.z) / (2 * radius) + 1) * 0.5;
            const alpha = (1 - dist / maxDist) * 0.35 * (0.35 + depthAlpha * 0.65);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw nodes sorted back-to-front
      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const depth = (p.z / radius + 1) * 0.5;
        const alpha = 0.35 + depth * 0.65;
        const rgb = colorMap[p.node.hue];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.node.size * p.scale * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.22).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.node.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rotation += 0.004;
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#6366F1]/15 via-[#3B82F6]/10 to-[#A855F7]/15 blur-3xl"
      />
      <canvas
        ref={canvasRef}
        aria-label="Interactive three-dimensional neural network visualization representing AI and connected digital infrastructure"
        className="relative z-10 w-full h-full block"
      />
    </div>
  );
}
