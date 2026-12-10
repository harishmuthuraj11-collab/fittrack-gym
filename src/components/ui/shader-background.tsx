import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils.ts';

interface ShaderBackgroundProps {
  className?: string;
  intensity?: 'subtle' | 'promotional';
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Adapted strictly to FitTrack obsidian (#0D0D0D) and ember orange (#FF8500 / #FFAA00) palette
const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_intensity;

  float wave(vec2 uv, float freq, float speed, float offset) {
    return sin(uv.x * freq + u_time * speed + offset) * 0.14
         + cos(uv.x * (freq * 0.55) - u_time * (speed * 0.7) + offset) * 0.08;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec3 obsidian = vec3(0.063, 0.063, 0.063);
    vec3 charcoal = vec3(0.094, 0.094, 0.094);
    vec3 ember = vec3(1.0, 0.341, 0.133);
    vec3 amber = vec3(1.0, 0.541, 0.0);

    float ribbon1 = exp(-abs(uv.y - (0.38 + wave(uv, 3.2, 0.35, 0.4))) * 14.0);
    float ribbon2 = exp(-abs(uv.y - (0.62 + wave(uv, 2.4, -0.25, 1.9))) * 18.0);
    float glow = smoothstep(0.95, 0.1, length(uv - vec2(0.75, 0.45)));

    vec3 color = mix(obsidian, charcoal, glow * 0.55);
    color += ember * ribbon1 * 0.22 * u_intensity;
    color += amber * ribbon2 * 0.12 * u_intensity;

    // Keep left text-safe zone deep obsidian for effortless contrast
    float leftMask = smoothstep(0.05, 0.75, uv.x);
    color = mix(obsidian, color, 0.35 + 0.65 * leftMask);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ShaderBackground({
  className,
  intensity = 'subtle',
}: ShaderBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFallbackActive(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      setFallbackActive(true);
      return;
    }

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });

    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFallbackActive(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const intensityLoc = gl.getUniformLocation(program, 'u_intensity');

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();
    const intensityValue = intensity === 'promotional' ? 1.0 : 0.72;

    const render = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const elapsed = (now - startTime) * 0.001;
      gl.useProgram(program);
      gl.enableVertexAttribArray(positionLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(intensityLoc, intensityValue);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [intensity]);

  if (fallbackActive) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,87,34,0.16),rgba(24,24,24,0.45)_45%,rgba(16,16,16,1)_85%)]',
          className
        )}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="fittrack-shader-bg"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  );
}
