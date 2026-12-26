import React, { useEffect, useRef } from 'react';

type Rgb = [number, number, number];
interface Palette {
  shadow: Rgb;
  body: Rgb;
  light: Rgb;
}

const hex = (value: string): Rgb => {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const palette = (shadow: string, body: string, light: string): Palette => ({ shadow: hex(shadow), body: hex(body), light: hex(light) });

export const MATERIALS = {
  gold: palette('#2a1505', '#b5792a', '#ffe7a8'),
  pearl: palette('#3a2420', '#c39c92', '#fff3ea'),
  silver: palette('#14181d', '#7f8994', '#f4f8fc'),
  water: palette('#04222b', '#2b8a9e', '#d6fbff'),
  clay: palette('#2b120e', '#ab6550', '#ffe0cf'),
};
export type MaterialName = keyof typeof MATERIALS;

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

// A flowing height field, lit like polished metal.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;
uniform float press;
uniform vec2 tilt;
uniform vec3 shadow;
uniform vec3 body;
uniform vec3 light;

float height(vec2 p) {
  float t = time * 0.11;
  p += 0.55 * sin(p.yx * 1.25 + vec2(t, -t * 1.2));
  p += 0.40 * sin(p.yx * 1.90 + vec2(-t * 1.3, t));
  p += 0.22 * sin(p.yx * 3.10 + vec2(t * 0.8, t * 1.5));
  return 0.5 * sin(p.x * 1.7 + p.y * 1.1) + 0.3 * sin(p.y * 2.3 - p.x * 0.6 + t);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - size) / min(size.x, size.y);
  vec2 p = uv * 0.85;
  vec2 d = uv - pointer;
  float touch = exp(-dot(d, d) * 2.2) * press;
  p += d * touch * 0.5 + tilt * 0.5;

  float e = 0.012;
  float h = height(p);
  vec2 slope = vec2(height(p + vec2(e, 0.0)) - h, height(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-slope * 0.75 + tilt * 0.35, 1.0));

  float sky = 0.5 + 0.5 * sin(n.y * 3.4 + n.x * 2.1 + h * 1.3);
  float glint = pow(max(dot(n, normalize(vec3(-0.45, 0.65, 0.62))), 0.0), 26.0);
  float rim = pow(max(dot(n, normalize(vec3(0.7, -0.35, 0.6))), 0.0), 14.0);

  vec3 c = mix(shadow, body, smoothstep(0.08, 0.72, sky));
  c = mix(c, light, smoothstep(0.80, 1.0, sky) * 0.45);
  c += light * (glint * 0.55 + rim * 0.16 + touch * 0.14);
  gl_FragColor = vec4(c, 1.0);
}`;

const css = (c: Rgb) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`;

/** Liquid metal background. Falls back to a plain gradient where WebGL is not available. */
const Material: React.FC<{ name: MaterialName; className?: string }> = ({ name, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef<Palette>(MATERIALS[name]);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = MATERIALS[name];
    redraw.current();
  }, [name]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = Object.fromEntries(
      ['size', 'time', 'pointer', 'press', 'tilt', 'shadow', 'body', 'light'].map((u) => [u, gl.getUniformLocation(program, u)])
    );
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const current: Palette = { ...target.current };
    const pointer = { x: 9, y: 9, toX: 9, toY: 9, press: 0, toPress: 0 };
    const tilt = { x: 0, y: 0, toX: 0, toY: 0, startX: NaN, startY: NaN };
    let flow = 12;
    let stir = 0;
    let scrolled = window.scrollY;
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (elapsed: number) => {
      const ease = still ? 1 : 0.06;
      (['shadow', 'body', 'light'] as const).forEach((key) => {
        current[key] = current[key].map((v, i) => v + (target.current[key][i] - v) * ease) as Rgb;
        gl.uniform3fv(uniform[key], current[key]);
      });
      pointer.x += (pointer.toX - pointer.x) * 0.08;
      pointer.y += (pointer.toY - pointer.y) * 0.08;
      gl.uniform2f(uniform.size, canvas.width, canvas.height);
      pointer.press += (pointer.toPress - pointer.press) * 0.07;
      tilt.x += (tilt.toX - tilt.x) * 0.08;
      tilt.y += (tilt.toY - tilt.y) * 0.08;
      stir *= 0.94;
      if (!still) flow += (elapsed / 1000) * (1 + stir);
      gl.uniform1f(uniform.time, flow);
      gl.uniform1f(uniform.press, still ? 0 : pointer.press);
      gl.uniform2f(uniform.tilt, tilt.x, tilt.y);
      gl.uniform2f(uniform.pointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      // The movement is slow, so 30 frames a second looks the same and saves battery.
      if (now - last < 32) return;
      const elapsed = Math.min(now - last, 100);
      last = now;
      draw(elapsed);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (still) draw(0);
      else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    redraw.current = () => still && draw(0);

    const resize = () => {
      // The pattern is soft, so a small canvas scaled up is enough even on slow phones.
      const scale = Math.min(1, 640 / Math.max(canvas.clientWidth, canvas.clientHeight));
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(0);
    };
    const moveTo = (clientX: number, clientY: number) => {
      const box = canvas.getBoundingClientRect();
      const half = Math.min(box.width, box.height) / 2;
      const first = pointer.toX === 9;
      pointer.toX = (clientX - box.left - box.width / 2) / half;
      pointer.toY = -(clientY - box.top - box.height / 2) / half;
      if (first) Object.assign(pointer, { x: pointer.toX, y: pointer.toY });
      pointer.toPress = 1;
    };
    const onMouse = (event: PointerEvent) => event.pointerType === 'mouse' && moveTo(event.clientX, event.clientY);
    // Touch events keep arriving while the page scrolls; pointer events stop.
    const onTouch = (event: TouchEvent) => moveTo(event.touches[0].clientX, event.touches[0].clientY);
    const onRelease = () => {
      pointer.toPress = 0;
    };
    // Scrolling stirs the liquid.
    const onScroll = () => {
      stir = Math.min(14, stir + Math.abs(window.scrollY - scrolled) * 0.03);
      scrolled = window.scrollY;
    };
    // Tilting the phone moves the light, measured from how it was first held.
    const onTilt = ({ gamma, beta }: DeviceOrientationEvent) => {
      if (gamma === null || beta === null) return;
      if (Number.isNaN(tilt.startX)) Object.assign(tilt, { startX: gamma, startY: beta });
      const limit = (v: number) => Math.max(-1, Math.min(1, v / 28));
      tilt.toX = limit(gamma - tilt.startX);
      tilt.toY = limit(beta - tilt.startY);
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(canvas);
    if (!still) {
      window.addEventListener('pointermove', onMouse, { passive: true });
      window.addEventListener('touchstart', onTouch, { passive: true });
      window.addEventListener('touchmove', onTouch, { passive: true });
      window.addEventListener('touchend', onRelease);
      window.addEventListener('touchcancel', onRelease);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('deviceorientation', onTilt);
    }
    document.addEventListener('visibilitychange', update);
    return () => {
      cancelAnimationFrame(frame);
      redraw.current = () => {};
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', onMouse);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onRelease);
      window.removeEventListener('touchcancel', onRelease);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('deviceorientation', onTilt);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const { shadow, body } = MATERIALS[name];
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full ${className}`}
      style={{ background: `linear-gradient(135deg, ${css(shadow)}, ${css(body)}, ${css(shadow)})` }}
    />
  );
};

export default Material;
