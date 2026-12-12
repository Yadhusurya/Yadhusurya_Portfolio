import { useEffect, useRef } from 'react';
import {
  assignParticleTone,
  projectParticle,
  stepWarpParticle,
  type SparkTone,
  type WarpParticle,
} from '../utils/portfolioLogic';

const MAX_DEPTH = 1100;
const PARTICLE_COUNT = 165;

const TONE_RGB: Record<SparkTone, [number, number, number]> = {
  crimson: [255, 62, 88],
  yellow: [255, 212, 74],
  white: [255, 244, 232],
};

function createParticles(spreadX: number, spreadY: number): WarpParticle[] {
  const list: WarpParticle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const z = Math.random() * MAX_DEPTH + 40;
    const tone = assignParticleTone(i, false);
    list.push({
      x: (Math.random() - 0.5) * spreadX,
      y: (Math.random() - 0.5) * spreadY,
      z,
      prevZ: z,
      radius: 0.9 + Math.random() * 1.45,
      brightness: 0.55 + Math.random() * 0.45,
      isBokeh: false,
      tone,
    });
  }
  return list;
}

function createGlowSprite(
  size: number,
  stops: Array<[number, string]>
): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const half = size / 2;
    const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

export default function CrimsonWarpCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Identical glow curves for crimson, golden-yellow, and warm-white stars
    const starHalos: Record<SparkTone, HTMLCanvasElement> = {
      crimson: createGlowSprite(32, [
        [0, 'rgba(255, 224, 228, 0.95)'],
        [0.24, 'rgba(255, 62, 88, 0.65)'],
        [0.62, 'rgba(239, 35, 60, 0.22)'],
        [1, 'rgba(239, 35, 60, 0)'],
      ]),
      yellow: createGlowSprite(32, [
        [0, 'rgba(255, 248, 220, 0.95)'],
        [0.24, 'rgba(255, 212, 74, 0.65)'],
        [0.62, 'rgba(255, 190, 42, 0.22)'],
        [1, 'rgba(255, 176, 20, 0)'],
      ]),
      white: createGlowSprite(32, [
        [0, 'rgba(255, 255, 255, 0.95)'],
        [0.24, 'rgba(255, 244, 232, 0.6)'],
        [0.62, 'rgba(255, 236, 220, 0.2)'],
        [1, 'rgba(255, 236, 220, 0)'],
      ]),
    };

    const nebulaPrimarySprite = createGlowSprite(256, [
      [0, 'rgba(240, 24, 52, 0.44)'],
      [0.38, 'rgba(164, 14, 34, 0.24)'],
      [0.75, 'rgba(65, 8, 18, 0.08)'],
      [1, 'rgba(5, 5, 7, 0)'],
    ]);
    const nebulaSecondarySprite = createGlowSprite(256, [
      [0, 'rgba(255, 48, 72, 0.29)'],
      [0.45, 'rgba(128, 12, 30, 0.14)'],
      [1, 'rgba(5, 5, 7, 0)'],
    ]);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles = createParticles(width * 2.1, height * 2.1);

    let lastScrollY = window.scrollY;
    let warpVelocity = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;
    let animationId = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = Math.abs(nextY - lastScrollY);
      lastScrollY = nextY;
      warpVelocity = Math.min(44, warpVelocity + delta * 0.4);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = event.clientX / Math.max(width, 1) - 0.5;
      const ny = event.clientY / Math.max(height, 1) - 0.5;
      targetOffsetX = -nx * 52;
      targetOffsetY = -ny * 36;
    };

    const drawFrame = (animate: boolean) => {
      const scrollRatio =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - height);

      ctx.globalAlpha = 1;
      // Deep obsidian base fill
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, width, height);

      // Volumetric breathing crimson nebulae shifting organically with scroll
      const nebula1X =
        width * (0.68 - Math.sin(scrollRatio * Math.PI * 1.4 + time * 0.18) * 0.24);
      const nebula1Y =
        height * (0.44 + Math.cos(scrollRatio * Math.PI * 1.2 + time * 0.14) * 0.16);
      const nebula1R = Math.max(width, height) * 0.58;
      ctx.drawImage(
        nebulaPrimarySprite,
        nebula1X - nebula1R,
        nebula1Y - nebula1R,
        nebula1R * 2,
        nebula1R * 2
      );

      const nebula2X =
        width * (0.24 + Math.cos(scrollRatio * Math.PI * 1.8 + time * 0.12) * 0.18);
      const nebula2Y =
        height * (0.72 - Math.sin(scrollRatio * Math.PI * 1.3) * 0.22);
      const nebula2R = Math.max(width, height) * 0.46;
      ctx.drawImage(
        nebulaSecondarySprite,
        nebula2X - nebula2R,
        nebula2Y - nebula2R,
        nebula2R * 2,
        nebula2R * 2
      );

      const baseSpeed = animate ? 2.2 + warpVelocity : 0;
      const focalLength = Math.min(width, height) * 0.62;

      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;

      for (let i = 0; i < particles.length; i += 1) {
        let p = particles[i];
        if (animate) {
          p = stepWarpParticle(
            p,
            baseSpeed,
            MAX_DEPTH,
            width * 2.1,
            height * 2.1
          );
          particles[i] = p;
        }

        const current = projectParticle(
          p,
          width,
          height,
          focalLength,
          currentOffsetX,
          currentOffsetY
        );

        if (
          current.screenX < -120 ||
          current.screenX > width + 120 ||
          current.screenY < -120 ||
          current.screenY > height + 120
        ) {
          continue;
        }

        const depthFade = Math.max(0, Math.min(1, 1 - p.z / MAX_DEPTH));
        const tone = p.tone ?? 'crimson';
        const [r, g, b] = TONE_RGB[tone];
        const starAlpha = Math.min(1, depthFade * p.brightness);

        const prev = projectParticle(
          { ...p, z: p.prevZ },
          width,
          height,
          focalLength,
          currentOffsetX,
          currentOffsetY
        );

        // Unified crisp star dot radius across all colors (red, yellow, white)
        const dotR = Math.max(0.75, Math.min(2.6, p.radius * current.scale * 0.72));

        // Graceful tapered shooting-star tail (subtle at cruise, elongated during scroll warp)
        if (animate && depthFade > 0.12) {
          const dx = prev.screenX - current.screenX;
          const dy = prev.screenY - current.screenY;
          const stepDist = Math.hypot(dx, dy);

          if (stepDist > 0.05) {
            const tailBoost = warpVelocity > 2.5 ? 2.4 : 6.2;
            const maxTailLen = warpVelocity > 2.5 ? 96 : 28;
            const tailLen = Math.min(maxTailLen, stepDist * tailBoost);
            const invDist = 1 / stepDist;
            const tailX = current.screenX + dx * invDist * tailLen;
            const tailY = current.screenY + dy * invDist * tailLen;

            const tailGrad = ctx.createLinearGradient(
              current.screenX,
              current.screenY,
              tailX,
              tailY
            );
            tailGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${starAlpha * 0.85})`);
            tailGrad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${starAlpha * 0.3})`);
            tailGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

            ctx.globalAlpha = 1;
            ctx.strokeStyle = tailGrad;
            ctx.lineWidth = Math.max(0.7, dotR * 0.95);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(current.screenX, current.screenY);
            ctx.stroke();
          }
        }

        // Identical tight star halo across red, yellow, and white stars
        if (depthFade > 0.16) {
          const haloR = dotR * 2.8;
          ctx.globalAlpha = starAlpha * 0.78;
          ctx.drawImage(
            starHalos[tone],
            current.screenX - haloR,
            current.screenY - haloR,
            haloR * 2,
            haloR * 2
          );
        }

        // Crisp luminous star head
        ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, starAlpha * 0.95)})`;
        ctx.beginPath();
        ctx.arc(current.screenX, current.screenY, dotR, 0, Math.PI * 2);
        ctx.fill();

        // Tiny bright specular star core for close shooting stars
        if (depthFade > 0.45 && dotR > 1.05) {
          ctx.fillStyle = `rgba(255, 250, 242, ${starAlpha * 0.82})`;
          ctx.beginPath();
          ctx.arc(current.screenX, current.screenY, dotR * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      if (animate) {
        warpVelocity *= 0.91;
        if (warpVelocity < 0.05) warpVelocity = 0;
        time += 0.016;
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        if (!document.hidden) {
          drawFrame(true);
        }
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="crimson-warp-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
