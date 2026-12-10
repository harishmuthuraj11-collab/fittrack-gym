// @ts-nocheck — preserves the procedural WebGL ribbon renderer while adapting sizing and FitTrack palette.
'use client';

import * as React from 'react';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WovenGlassButtonProps {
  className?: string;
  style?: React.CSSProperties;
  onActivate?: () => void;
  size?: 'header' | 'hero';
  label?: string;
}

/**
 * FitTrack Orange Glass Capsule -> Woven Sphere on hover/focus -> Blooming Ribbons on click.
 * Procedural WebGL ribbons with automatic graceful CSS button fallback if WebGL is unavailable
 * or reduced motion is preferred.
 */
export default function WovenGlassButton({
  className,
  style,
  onActivate,
  size = 'header',
  label = 'Book Free Trial',
}: WovenGlassButtonProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const onActivateRef = React.useRef(onActivate);
  const [fallbackMode, setFallbackMode] = React.useState(false);

  React.useEffect(() => {
    onActivateRef.current = onActivate;
  }, [onActivate]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    if (!canvas || !button) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setFallbackMode(true);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallbackMode(true);
      return;
    }

    const clamp = (x: number) => Math.max(0, Math.min(1, x));
    const ease = (x: number) => {
      const c = clamp(x);
      return c * c * (3 - 2 * c);
    };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const makeCanvas = (w: number, h: number) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      return c;
    };

    let disposed = false;
    let renderer: ReturnType<typeof createWovenRenderer> | null = null;
    let phase = 0;
    let hover = false;
    let focus = false;
    let playing = false;
    let frame = 0;
    let lastState: Record<string, number> = {};

    try {
      renderer = createWovenRenderer(makeCanvas, label);
    } catch {
      setFallbackMode(true);
      return;
    }

    function paint(state: Record<string, number>) {
      if (disposed || !renderer || !ctx) return;
      lastState = state;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      renderer.draw(ctx, state, 800, 620);
    }

    function resize() {
      if (disposed || !canvas) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 800 * ratio;
      canvas.height = 620 * ratio;
      if (renderer) paint(lastState);
    }

    function settle() {
      if (!renderer || playing || disposed) return;
      cancelAnimationFrame(frame);
      const from = phase;
      const target = hover || focus ? 1 : 0;
      const start = performance.now();
      const duration = (target ? 680 : 520) * Math.max(0.25, Math.abs(target - from));

      function tick(now: number) {
        if (disposed) return;
        const t = clamp((now - start) / duration);
        phase = mix(from, target, ease(t));
        paint({ collapse: phase, open: 0 });
        if (t < 1) frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }

    function reset() {
      playing = false;
      button.removeAttribute('aria-disabled');
      phase = hover || focus ? 1 : 0;
      paint({ collapse: phase });
      settle();
    }

    function play() {
      if (!renderer || playing || disposed) return;
      playing = true;
      cancelAnimationFrame(frame);
      button.setAttribute('aria-disabled', 'true');
      const start = performance.now();
      const initial = phase;
      const gatherDuration = phase < 0.98 ? Math.max(80, (1 - phase) * 580) : 0;

      function tick(now: number) {
        if (disposed) return;
        const elapsed = now - start;
        if (elapsed < gatherDuration) {
          phase = mix(initial, 1, ease(elapsed / gatherDuration));
          paint({ collapse: phase, open: 0 });
          frame = requestAnimationFrame(tick);
          return;
        }
        const t = elapsed - gatherDuration;
        const unfolding = ease((t - 80) / 560);
        const rewind = ease((t - 900) / 260);
        const returning = ease((t - 1160) / 160);
        const collapse = mix(1, hover || focus ? 1 : 0, returning);
        const open = unfolding * (1 - rewind);
        paint({
          collapse,
          open,
          press: Math.sin(clamp(t / 180) * Math.PI) * (1 - unfolding),
        });
        if (t >= 1320) {
          reset();
          return;
        }
        frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }

    const controller = new AbortController();
    const listen = (
      target: EventTarget,
      event: string,
      handler: EventListenerOrEventListenerObject
    ) => target.addEventListener(event, handler, { signal: controller.signal });

    listen(button, 'click', () => {
      if (!playing) {
        play();
        onActivateRef.current?.();
      }
    });
    listen(button, 'pointerenter', (e: PointerEvent) => {
      if (e.pointerType !== 'touch') {
        hover = true;
        settle();
      }
    });
    listen(button, 'pointerleave', () => {
      hover = false;
      settle();
    });
    listen(button, 'pointerdown', () => {
      if (renderer && !playing && phase > 0.95) {
        cancelAnimationFrame(frame);
        paint({ collapse: 1, press: 1 });
      }
    });
    listen(button, 'pointerup', () => {
      if (!playing) settle();
    });
    listen(button, 'pointercancel', settle);
    listen(button, 'focus', () => {
      focus = button.matches(':focus-visible');
      settle();
    });
    listen(button, 'blur', () => {
      focus = false;
      settle();
    });
    listen(window, 'resize', resize);

    button.disabled = false;
    resize();
    paint({});

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      controller.abort();
      renderer?.dispose();
    };
  }, [label]);

  if (fallbackMode) {
    return (
      <button
        type="button"
        aria-label={label}
        onClick={() => onActivate?.()}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] font-semibold text-white shadow-lg shadow-[#FF5722]/25 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] cursor-pointer whitespace-nowrap',
          size === 'header' ? 'h-11 px-5 text-sm' : 'h-12 px-7 text-base',
          className
        )}
        style={style}
      >
        <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    );
  }

  // Compact capsule container keeps navbar/hero layout crisp while centered canvas animates ribbons freely
  const isHero = size === 'hero';
  const containerClass = isHero
    ? 'relative inline-flex h-[52px] w-[224px] items-center justify-center shrink-0'
    : 'relative inline-flex h-[44px] w-[192px] items-center justify-center shrink-0';

  const canvasStyle: React.CSSProperties = isHero
    ? {
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '440px',
        height: '341px',
        pointerEvents: 'none',
        zIndex: 1,
      }
    : {
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '380px',
        height: '294.5px',
        pointerEvents: 'none',
        zIndex: 1,
      };

  return (
    <div
      className={cn(containerClass, className)}
      data-slot="woven-glass-button"
      style={{ isolation: 'isolate', ...style }}
    >
      <style>{`[data-slot="woven-glass-trigger"]:focus-visible{outline:2px solid #FF8A00;outline-offset:4px}[data-slot="woven-glass-trigger"]:disabled{cursor:wait}`}</style>
      <canvas
        ref={canvasRef}
        width={800}
        height={620}
        aria-hidden="true"
        style={canvasStyle}
      />
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        data-slot="woven-glass-trigger"
        className="relative z-10 h-full w-full rounded-full border-0 bg-transparent p-0 cursor-pointer"
        style={{
          touchAction: 'manipulation',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <span className="sr-only">{label}</span>
      </button>
    </div>
  );
}

function createWovenRenderer(makeCanvas, labelText: string) {
  const pi = Math.PI;
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const blend = (a: number[], b: number[], t: number) =>
    a.map((v, i) => mix(v, b[i], clamp(t)));
  const norm = (v: number[]) => {
    const d = Math.hypot(...v) || 1;
    return v.map((x) => x / d);
  };
  const cross = (a: number[], b: number[]) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const profiles = Array.from({ length: 5 }, (_, index) => ({
    index,
    angle: -108 + index * 36,
    length: [190, 180, 196, 182, 187][index],
    spread: [36, 40, 37, 40, 36][index],
    width: [47, 45, 50, 48, 46][index],
    twist: 0.25 + index * 0.13,
  }));

  function shape(ctx: CanvasRenderingContext2D, roundness: number) {
    // Slightly wider capsule so "Book Free Trial →" fits with balanced glass margins.
    const idle = [
      [-140, -50, -82, -50, -42, -50, 0, -50],
      [0, -50, 42, -50, 82, -50, 140, -50],
      [140, -50, 174, -50, 196, -28, 196, 0],
      [196, 0, 196, 28, 174, 50, 140, 50],
      [140, 50, 82, 50, 42, 50, 0, 50],
      [0, 50, -42, 50, -82, 50, -140, 50],
      [-140, 50, -174, 50, -196, 28, -196, 0],
      [-196, 0, -196, -28, -174, -50, -140, -50],
    ];
    const handle = (4 / 3) * Math.tan(pi / 16);
    const rx = 108;
    const ry = 53;
    ctx.beginPath();
    idle.forEach((segment, i) => {
      const a = ((-135 + i * 45) * pi) / 180;
      const b = a + pi / 4;
      const circle = [
        rx * Math.cos(a),
        ry * Math.sin(a),
        rx * (Math.cos(a) - handle * Math.sin(a)),
        ry * (Math.sin(a) + handle * Math.cos(a)),
        rx * (Math.cos(b) + handle * Math.sin(b)),
        ry * (Math.sin(b) - handle * Math.cos(b)),
        rx * Math.cos(b),
        ry * Math.sin(b),
      ];
      const points = segment.map((value, k) => mix(value, circle[k], roundness));
      if (i === 0) ctx.moveTo(points[0], points[1]);
      ctx.bezierCurveTo(...(points.slice(2) as [number, number, number, number, number, number]));
    });
    ctx.closePath();
  }

  function ellipseGlow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    rx: number,
    ry: number,
    stops: [number, string][]
  ) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    stops.forEach((s) => g.addColorStop(...s));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, pi * 2);
    ctx.fill();
    ctx.restore();
  }

  function capsule(ctx: CanvasRenderingContext2D, pinch: number, alpha: number) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    shape(ctx, pinch);
    const base = ctx.createLinearGradient(0, -52, 0, 52);
    [
      [0, '#ffc875'],
      [0.14, '#ff8a00'],
      [0.4, '#ff5722'],
      [0.72, '#d84315'],
      [0.9, '#ef5323'],
      [1, '#ffab40'],
    ].forEach(([offset, color]) => base.addColorStop(offset as number, color as string));
    ctx.fillStyle = base;
    ctx.fill();

    ctx.save();
    shape(ctx, pinch);
    ctx.clip();
    ctx.scale(1 - pinch * 0.3, 1);
    ellipseGlow(ctx, -68, 12, 138, 72, [
      [0, 'rgba(165, 38, 0, .72)'],
      [0.53, 'rgba(191, 54, 12, .38)'],
      [1, 'rgba(230, 74, 25, 0)'],
    ]);
    ellipseGlow(ctx, 108, 22, 120, 86, [
      [0, 'rgba(180, 46, 8, .55)'],
      [0.5, 'rgba(216, 67, 21, .2)'],
      [1, 'rgba(216, 67, 21, 0)'],
    ]);
    ellipseGlow(ctx, 88, -50, 140, 62, [
      [0, 'rgba(255, 240, 214, .92)'],
      [0.27, 'rgba(255, 190, 110, .68)'],
      [0.63, 'rgba(255, 138, 0, .16)'],
      [1, 'rgba(255, 138, 0, 0)'],
    ]);
    ellipseGlow(ctx, -155, -28, 52, 48, [
      [0, 'rgba(255, 210, 140, .6)'],
      [0.45, 'rgba(255, 138, 0, .25)'],
      [1, 'rgba(255, 138, 0, 0)'],
    ]);
    ellipseGlow(ctx, 0, 60, 190, 28, [
      [0, 'rgba(255, 198, 120, .78)'],
      [0.6, 'rgba(255, 112, 67, .18)'],
      [1, 'rgba(255, 112, 67, 0)'],
    ]);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    [
      [-146, -31, 44, 15],
      [136, -34, 40, 13],
      [-126, 38, 44, 10],
      [140, 35, 36, 13],
    ].forEach(([x, y, rx, ry]) =>
      ellipseGlow(ctx, x, y, rx, ry, [
        [0, 'rgba(255, 244, 224, .9)'],
        [0.36, 'rgba(255, 178, 92, .48)'],
        [1, 'rgba(255, 178, 92, 0)'],
      ])
    );
    ctx.restore();
    ctx.restore();

    const edge = ctx.createLinearGradient(0, -52, 0, 52);
    [
      [0, '#ffe0b2'],
      [0.2, '#ffab40'],
      [0.6, '#e64a19'],
      [1, '#ffcc80'],
    ].forEach(([offset, color]) => edge.addColorStop(offset as number, color as string));
    ctx.strokeStyle = edge;
    ctx.lineWidth = 2;
    shape(ctx, pinch);
    ctx.stroke();

    ctx.save();
    ctx.scale(0.984, 0.947);
    shape(ctx, pinch);
    const inner = ctx.createLinearGradient(0, -52, 0, 52);
    inner.addColorStop(0, 'rgba(255, 245, 230, .68)');
    inner.addColorStop(0.34, 'rgba(255, 204, 128, .04)');
    inner.addColorStop(0.84, 'rgba(255, 138, 0, .02)');
    inner.addColorStop(1, 'rgba(255, 183, 77, .65)');
    ctx.strokeStyle = inner;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function ribbon(profile: (typeof profiles)[number], turn: number, open: number, gather = 1) {
    const index = profile.index + (turn ? 5 : 0);
    const theta = ((profile.angle + turn) * pi) / 180;
    const cs = Math.cos(theta);
    const sn = Math.sin(theta);
    const R = profile.length;
    const S = profile.spread;
    const N = 64;
    const M = 12;
    const grid: any[] = [];
    const angle = turn ? 1.02 : -0.62;
    const axis = norm([Math.cos(angle) * 0.83, Math.sin(angle) * 0.83, turn ? 0.59 : 0.36]);
    const beltLatitude = Math.asin([-0.68, -0.34, 0, 0.34, 0.68][profile.index]);
    const U = norm(cross(axis, [0, 1, 0]));
    const V = cross(axis, U);

    function rotate(point: number[]) {
      const [x, y, z] = point;
      const c = Math.cos(-0.55);
      const s = Math.sin(-0.55);
      const xx = x * c - y * s;
      const yy = x * s + y * c;
      return [
        xx,
        yy * Math.cos(0.24) - z * Math.sin(0.24),
        yy * Math.sin(0.24) + z * Math.cos(0.24),
      ];
    }

    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const a = pi * t;
      const sa = Math.sin(a);
      const radius = R * Math.pow(sa, 0.94);
      const y = S * Math.sin(2 * a) * Math.pow(sa, 0.35) + R * 0.23 * sa * sa;
      const center = [
        radius,
        y,
        48 * sa + 32 * Math.sin(2 * a) * sa + (profile.index % 2 ? 15 : -8) * sa,
      ];
      const dt = 0.0001;
      const ta = Math.max(0.00001, t - dt);
      const tb = Math.min(0.99999, t + dt);
      const X = (val: number) => R * Math.pow(Math.sin(pi * val), 0.94);
      const Y = (val: number) =>
        S * Math.sin(2 * pi * val) * Math.pow(Math.sin(pi * val), 0.35) +
        R * 0.23 * Math.sin(pi * val) ** 2;
      const tangent = norm([X(tb) - X(ta), Y(tb) - Y(ta), 0]);
      const twist = a * 1.3 + profile.twist;
      const width = profile.width * Math.pow(sa, 0.52);
      const row: any[] = [];
      const orbit = t * 2 * pi + index * 0.24;
      const r = 100 + 2 * Math.sin(orbit * 4 + index);
      const onRing = U.map((value, k) => value * Math.cos(orbit) + V[k] * Math.sin(orbit));

      for (let j = 0; j <= M; j++) {
        const u = (j / M) * 2 - 1;
        const latitude = beltLatitude + (u * 13.5) / r;
        let closed = rotate(
          onRing.map(
            (value, k) =>
              (r + 5 * (1 - u * u)) * (value * Math.cos(latitude) + axis[k] * Math.sin(latitude))
          )
        );
        if (gather < 1) {
          const delay = (profile.index % 3) * 0.035;
          const q = clamp((gather - delay) / (1 - delay));
          const travel = q * q * (3 - 2 * q);
          const lift = Math.sin(pi * travel);
          const flat = [closed[0] * 1.65, closed[1] * 0.5, closed[2] * 0.52];
          const moving = closed.map((value, k) => mix(flat[k], value, travel));
          const bulge = 1 + lift * (0.22 + 0.19 * Math.sin(orbit + index) ** 2);
          const turnAngle = (turn ? -1 : 1) * pi * (1 - travel);
          const ca = Math.cos(turnAngle);
          const saTurn = Math.sin(turnAngle);
          const x = moving[0] * bulge;
          const yMoved = moving[1] * bulge;
          const zMoved = moving[2] + lift * 22 * Math.sin(orbit * 2 + index);
          const tilt = lift * 0.45;
          const yy = yMoved * Math.cos(tilt) - zMoved * Math.sin(tilt);
          const zz = yMoved * Math.sin(tilt) + zMoved * Math.cos(tilt);
          closed = [x * ca - yy * saTurn, x * saTurn + yy * ca, zz];
        }
        const x = center[0] - tangent[1] * u * width * Math.cos(twist);
        const yy = center[1] + tangent[0] * u * width * Math.cos(twist);
        const z =
          center[2] +
          u * width * Math.sin(twist) +
          8 * Math.pow(1 - u * u, 1.15) * sa;
        const px = x * cs - yy * sn;
        const py = x * sn + yy * cs;
        const opened = [
          px,
          py * Math.cos(0.15) - z * Math.sin(0.15),
          py * Math.sin(0.15) + z * Math.cos(0.15),
        ];
        const blended = closed.map((value, k) => mix(value, opened[k], open));
        const length = Math.hypot(...blended) || 1;
        const targetLength = mix(Math.hypot(...closed), Math.hypot(...opened), open);
        row.push(blended.map((value) => (value * targetLength) / length));
      }
      grid.push(row);
    }

    const faces: any[] = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const v = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
        const a = v[1].map((x: number, k: number) => x - v[0][k]);
        const b = v[3].map((x: number, k: number) => x - v[0][k]);
        const normal = norm(cross(a, b));
        const mid = v[0].map((_: number, k: number) => v.reduce((s, p) => s + p[k], 0) / 4);
        const facing = Math.abs(normal[2]);
        let n = normal;
        if (n[2] < 0) n = n.map((x) => -x);
        const reflection = [2 * n[2] * n[0], 2 * n[2] * n[1], 2 * n[2] * n[2] - 1];
        const sky = mix(
          Math.exp(-Math.pow((reflection[1] + 0.42) / 0.29, 2)),
          Math.exp(-Math.pow((reflection[1] + 0.38) / 0.24, 6)),
          open
        );
        const narrow =
          mix(
            Math.exp(-Math.pow((reflection[0] - 0.55) / 0.13, 2)),
            Math.exp(-Math.pow((reflection[0] - 0.42) / 0.2, 4)),
            open
          ) * Math.exp(-Math.pow((reflection[1] + 0.1) / 0.75, 2));
        const rim = Math.pow(1 - facing, 3);
        // FitTrack Orange (#FF5722 -> #FF8A00) ribbon shading
        let color = blend(
          [230, 74, 25],
          [255, 138, 0],
          0.35 + 0.3 * Math.sin((i / N) * pi * 2 + profile.twist)
        );
        if (normal[2] < 0) color = blend(color, [255, 183, 77], 0.3);
        color = blend(color, [255, 243, 224], Math.min(0.95, sky * 0.9 + narrow * 0.85 + rim * 0.65));
        const alpha = 1;
        v.forEach((point) => {
          point.rgb = point.rgb || [0, 0, 0, 0];
          color.forEach((value, k) => (point.rgb[k] += value));
          point.rgb[3]++;
        });
        faces.push({
          v,
          z: mid[2],
          color: `rgba(${color.map((x) => Math.round(x)).join(',')},${alpha.toFixed(3)})`,
        });
      }
    }
    grid.forEach((row) =>
      row.forEach((point: any) => {
        if (point.rgb) point.rgb = point.rgb.slice(0, 3).map((value: number) => value / point.rgb[3]);
      })
    );
    return { faces, edges: [grid.map((r) => r[0]), grid.map((r) => r[M])] };
  }

  const surface = makeCanvas(784, 728);
  const gl = surface.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error('WebGL is unavailable');

  function shader(type: number, source: string) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) || 'Shader error');
    }
    return s;
  }

  const program = gl.createProgram();
  const vertex = shader(
    gl.VERTEX_SHADER,
    `attribute vec3 position;attribute vec3 color;varying vec3 tint;void main(){float perspective=680.0/(680.0-position.z);gl_Position=vec4(position.x*perspective/280.0,-position.y*perspective/260.0,-position.z/400.0,1.0);tint=color/255.0;}`
  );
  const fragment = shader(
    gl.FRAGMENT_SHADER,
    `precision mediump float;varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.0);}`
  );
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'Program link error');
  }

  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.viewport(0, 0, 784, 728);
  const positionLocation = gl.getAttribLocation(program, 'position');
  const colorLocation = gl.getAttribLocation(program, 'color');
  gl.enableVertexAttribArray(positionLocation);
  gl.enableVertexAttribArray(colorLocation);

  const meshCache = new Map();

  function petals(ctx: CanvasRenderingContext2D, open: number, alpha: number, gather = 1) {
    if (alpha <= 0) return;
    const openStep = Math.round(open * 40);
    const gatherStep = Math.round(gather * 32);
    const key = openStep + ':' + gatherStep;
    let mesh = meshCache.get(key);
    if (!mesh) {
      const meshes = profiles.flatMap((profile) =>
        [0, 180].map((turn) => ribbon(profile, turn, openStep / 40, gatherStep / 32))
      );
      const data = new Float32Array(
        meshes.reduce((sum, m) => sum + m.faces.length, 0) * 36
      );
      let offset = 0;
      for (const m of meshes) {
        for (const face of m.faces) {
          for (const index of [0, 1, 2, 0, 2, 3]) {
            const p = face.v[index];
            data.set([p[0], p[1], p[2], ...p.rgb], offset);
            offset += 6;
          }
        }
      }
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      mesh = { buffer, count: data.length / 6 };
      meshCache.set(key, mesh);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 24, 12);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(surface, -280, -260, 560, 520);
    ctx.restore();
  }

  function gathering(ctx: CanvasRenderingContext2D, progress: number, alpha: number) {
    petals(ctx, 0, alpha, progress);
  }

  function dispose() {
    for (const mesh of meshCache.values()) gl.deleteBuffer(mesh.buffer);
    meshCache.clear();
    gl.deleteProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  function draw(ctx: CanvasRenderingContext2D, state: Record<string, number> = {}, w = 800, h = 620) {
    const { collapse = 0, open = 0, press = 0, alpha = 1 } = state;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(w / 800, w / 800);

    ellipseGlow(ctx, 0, 96, 160 + open * 20, 40, [
      [0, 'rgba(255, 87, 34, .24)'],
      [0.53, 'rgba(255, 138, 0, .10)'],
      [1, 'rgba(255, 138, 0, 0)'],
    ]);

    const smooth = (x: number) => {
      const c = clamp(x);
      return c * c * (3 - 2 * c);
    };
    const skin = 1 - smooth((collapse - 0.08) / 0.34);
    const weave = smooth(collapse / 0.22);

    ctx.save();
    ctx.scale(1 - collapse * 0.12, 1);
    capsule(ctx, 0, skin);
    ctx.restore();

    if (collapse > 0) {
      ctx.save();
      const pressScale = 1 - press * 0.085;
      ctx.scale(pressScale, pressScale);
      if (collapse < 0.9999) gathering(ctx, collapse, weave * alpha);
      else petals(ctx, open, alpha);
      ctx.restore();
    }

    if (open > 0.2) {
      ellipseGlow(ctx, 0, 0, 30, 30, [
        [0, `rgba(255,255,255,${Math.min(1, open * 1.1) * alpha})`],
        [0.4, `rgba(255,224,178,${open * 0.25 * alpha})`],
        [1, 'rgba(255,183,77,0)'],
      ]);
    }

    if (collapse < 0.55) {
      ctx.save();
      ctx.globalAlpha = 1 - smooth(collapse / 0.55);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 26px Inter, Poppins, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(110, 24, 0, 0.45)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 1;
      ctx.fillText(labelText, -16, 1);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(116, 0);
      ctx.lineTo(138, 0);
      ctx.moveTo(129, -8);
      ctx.lineTo(138, 0);
      ctx.lineTo(129, 8);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  return { draw, dispose };
}
