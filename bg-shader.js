/* ============================================================================
 * FILE: bg-shader.js
 * PROJECT: Ranit Karmakar — Portfolio (WEB-DEV-1)
 * DESCRIPTION:
 *   Lightweight, zero-dependency raw WebGL2 (with WebGL1 fallback) full-screen
 *   fragment shader quad for the obsidian ambient background:
 *     - Deep obsidian/charcoal surface (#0B0B0D)
 *     - Slow organic flowing light mesh (domain-warped procedural waves)
 *     - Faint architectural grid lines
 *     - Subtle procedural GPU film grain (replaces heavy DOM SVG filters)
 *     - Restrained warm/lime-tinted (#D9F99D) pointer-reactive glow
 *
 * PERFORMANCE & ACCESSIBILITY GUARDRAILS:
 *   - Mounts ONLY after First Contentful Paint via requestIdleCallback
 *     (with setTimeout fallback) over an instant CSS obsidian gradient.
 *   - Single full-screen triangle quad (1 draw call, zero 3D geometry).
 *   - Pixel ratio capped at Math.min(window.devicePixelRatio || 1, 1.5).
 *   - Pauses requestAnimationFrame automatically when scrolled out of view
 *     (IntersectionObserver) or when document.hidden === true.
 *   - Renders a single static frame and disables motion when
 *     prefers-reduced-motion: reduce is active.
 *   - Fails silently to the CSS gradient if WebGL is unavailable or lost.
 * ============================================================================ */

(() => {
  'use strict';

  const state = {
    mounted: false,
    mountedAfterFcp: false,
    backend: 'css-fallback',
    running: false,
    inView: true,
    reducedMotion: false,
    dpr: 1,
    framesRendered: 0,
  };

  window.__PORTFOLIO_BG_DEBUG = () => ({ ...state });

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  state.reducedMotion = reducedMotionQuery.matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const VERT_GLSL3 = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_GLSL3 = `#version 300 es
    precision mediump float;

    in vec2 v_uv;
    out vec4 outColor;

    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform float u_pointerStrength;
    uniform float u_reduced;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

      float t = u_time * 0.14;

      // 1. Deep obsidian base (#0B0B0D)
      vec3 baseObsidian = vec3(0.043, 0.043, 0.051);
      vec3 charcoalLift = vec3(0.088, 0.092, 0.104);
      vec3 warmLime = vec3(0.851, 0.976, 0.616); // #D9F99D

      // 2. Slow organic flowing light mesh (domain-warped FBM)
      vec2 q = p * 2.1;
      vec2 warp = vec2(
        sin(q.y * 1.35 + t * 0.85) * 0.45 + cos(q.x * 1.1 - t * 0.62) * 0.35,
        cos(q.x * 1.45 - t * 0.72) * 0.45 + sin(q.y * 1.05 + t * 0.58) * 0.35
      );
      float flowA = sin((q.x + warp.x) * 1.8 + t * 0.45) * cos((q.y + warp.y) * 1.6 - t * 0.35);
      float flowB = valueNoise(q * 1.35 + warp * 0.85 + vec2(t * 0.25, -t * 0.2));
      float mesh = clamp(0.5 + flowA * 0.32 + (flowB - 0.5) * 0.46, 0.0, 1.0);
      float ribbon = smoothstep(0.28, 0.80, mesh);
      float crest = smoothstep(0.66, 0.92, mesh);

      // Subtle studio vignette keeping center portrait well-framed and edges deep
      float vignette = 1.0 - smoothstep(0.28, 1.08, length(p * vec2(0.82, 1.05)));

      vec3 col = mix(baseObsidian, charcoalLift, ribbon * (0.52 + 0.38 * vignette));
      col += warmLime * crest * 0.028 * (0.45 + 0.55 * vignette);

      // 3. Faint architectural hairline grid
      float cellPx = u_res.x >= 1200.0 ? 64.0 : (u_res.x >= 768.0 ? 56.0 : 48.0);
      vec2 gridPos = abs(fract(gl_FragCoord.xy / cellPx - 0.5) - 0.5) * cellPx;
      float lineDist = min(gridPos.x, gridPos.y);
      float gridLine = 1.0 - smoothstep(0.0, 1.15, lineDist);
      col += vec3(0.95, 0.96, 0.98) * gridLine * 0.028;

      // 4. Restrained warm/lime pointer-reactive glow
      if (u_pointerStrength > 0.001 && u_reduced < 0.5) {
        vec2 ptrP = vec2((u_pointer.x - 0.5) * aspect, u_pointer.y - 0.5);
        float d = length(p - ptrP);
        float softHalo = exp(-d * d * 5.2) * u_pointerStrength;
        float gridAccent = gridLine * exp(-d * d * 11.5) * u_pointerStrength;
        col += warmLime * softHalo * 0.058;
        col += warmLime * gridAccent * 0.11;
      }

      // 5. Subtle procedural film grain (static when reduced motion is enabled)
      float grainSeed = u_reduced > 0.5 ? 1.0 : floor(u_time * 12.0);
      float grain = hash21(gl_FragCoord.xy + vec2(grainSeed * 19.37, grainSeed * 7.13)) - 0.5;
      col += grain * 0.018;

      // Soft bottom fade into page canvas (#0B0B0D)
      float bottomFade = smoothstep(0.0, 0.16, uv.y);
      col = mix(baseObsidian, col, bottomFade);

      outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  const VERT_GLSL1 = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_GLSL1 = `
    precision mediump float;

    varying vec2 v_uv;

    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform float u_pointerStrength;
    uniform float u_reduced;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
      float t = u_time * 0.14;

      vec3 baseObsidian = vec3(0.043, 0.043, 0.051);
      vec3 charcoalLift = vec3(0.088, 0.092, 0.104);
      vec3 warmLime = vec3(0.851, 0.976, 0.616);

      vec2 q = p * 2.1;
      vec2 warp = vec2(
        sin(q.y * 1.35 + t * 0.85) * 0.45 + cos(q.x * 1.1 - t * 0.62) * 0.35,
        cos(q.x * 1.45 - t * 0.72) * 0.45 + sin(q.y * 1.05 + t * 0.58) * 0.35
      );
      float flowA = sin((q.x + warp.x) * 1.8 + t * 0.45) * cos((q.y + warp.y) * 1.6 - t * 0.35);
      float flowB = valueNoise(q * 1.35 + warp * 0.85 + vec2(t * 0.25, -t * 0.2));
      float mesh = clamp(0.5 + flowA * 0.32 + (flowB - 0.5) * 0.46, 0.0, 1.0);
      float ribbon = smoothstep(0.28, 0.80, mesh);
      float crest = smoothstep(0.66, 0.92, mesh);
      float vignette = 1.0 - smoothstep(0.28, 1.08, length(p * vec2(0.82, 1.05)));

      vec3 col = mix(baseObsidian, charcoalLift, ribbon * (0.52 + 0.38 * vignette));
      col += warmLime * crest * 0.028 * (0.45 + 0.55 * vignette);

      float cellPx = u_res.x >= 1200.0 ? 64.0 : (u_res.x >= 768.0 ? 56.0 : 48.0);
      vec2 gridPos = abs(fract(gl_FragCoord.xy / cellPx - 0.5) - 0.5) * cellPx;
      float lineDist = min(gridPos.x, gridPos.y);
      float gridLine = 1.0 - smoothstep(0.0, 1.15, lineDist);
      col += vec3(0.95, 0.96, 0.98) * gridLine * 0.028;

      if (u_pointerStrength > 0.001 && u_reduced < 0.5) {
        vec2 ptrP = vec2((u_pointer.x - 0.5) * aspect, u_pointer.y - 0.5);
        float d = length(p - ptrP);
        float softHalo = exp(-d * d * 5.2) * u_pointerStrength;
        float gridAccent = gridLine * exp(-d * d * 11.5) * u_pointerStrength;
        col += warmLime * softHalo * 0.058;
        col += warmLime * gridAccent * 0.11;
      }

      float grainSeed = u_reduced > 0.5 ? 1.0 : floor(u_time * 12.0);
      float grain = hash21(gl_FragCoord.xy + vec2(grainSeed * 19.37, grainSeed * 7.13)) - 0.5;
      col += grain * 0.018;

      float bottomFade = smoothstep(0.0, 0.16, uv.y);
      col = mix(baseObsidian, col, bottomFade);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl, vertSrc, fragSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function mountShaderBackground() {
    const canvas = document.getElementById('ambient-shader-canvas');
    if (!canvas) return;

    const ctxAttrs = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
    };

    let isWebGL2 = true;
    let gl = canvas.getContext('webgl2', ctxAttrs);
    if (!gl) {
      isWebGL2 = false;
      gl = canvas.getContext('webgl', ctxAttrs) || canvas.getContext('experimental-webgl', ctxAttrs);
    }
    if (!gl) return;

    const program = createProgram(
      gl,
      isWebGL2 ? VERT_GLSL3 : VERT_GLSL1,
      isWebGL2 ? FRAG_GLSL3 : FRAG_GLSL1
    );
    if (!program) return;

    // Single full-screen quad (2 triangles covering clip space -1..1)
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');
    const uPointerStrength = gl.getUniformLocation(program, 'u_pointerStrength');
    const uReduced = gl.getUniformLocation(program, 'u_reduced');

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    let rafId = null;
    let startTime = performance.now();
    let elapsed = 0;
    let lastTs = 0;

    const pointer = {
      tx: 0.5,
      ty: 0.5,
      x: 0.5,
      y: 0.5,
      targetStrength: 0,
      strength: 0,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
      const w = Math.max(1, rect.width || window.innerWidth);
      const h = Math.max(1, rect.height || window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      state.dpr = dpr;

      const bw = Math.max(1, Math.floor(w * dpr));
      const bh = Math.max(1, Math.floor(h * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      gl.viewport(0, 0, bw, bh);
      renderFrame(elapsed);
    };

    const renderFrame = (timeSec) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, timeSec);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uPointerStrength, pointer.strength);
      gl.uniform1f(uReduced, state.reducedMotion ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      state.framesRendered += 1;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      state.running = false;
      lastTs = 0;
    };

    const tick = (now) => {
      if (!state.inView || document.hidden || state.reducedMotion) {
        stopLoop();
        return;
      }

      const dt = lastTs ? Math.min((now - lastTs) * 0.001, 0.05) : 0.016;
      lastTs = now;
      elapsed += dt;

      const posEase = 1 - Math.exp(-5.0 * dt);
      const strEase = 1 - Math.exp(-(pointer.targetStrength > 0.5 ? 4.2 : 2.0) * dt);
      pointer.x += (pointer.tx - pointer.x) * posEase;
      pointer.y += (pointer.ty - pointer.y) * posEase;
      pointer.strength += (pointer.targetStrength - pointer.strength) * strEase;

      renderFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !state.inView || document.hidden || state.reducedMotion) return;
      state.running = true;
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    };

    if (isFinePointer) {
      window.addEventListener(
        'pointermove',
        (e) => {
          if (state.reducedMotion || e.pointerType === 'touch') return;
          const rect = canvas.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          pointer.ty = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
          pointer.targetStrength = 1;
        },
        { passive: true }
      );

      const fadeOutPointer = () => {
        pointer.targetStrength = 0;
      };
      document.addEventListener('mouseleave', fadeOutPointer);
      window.addEventListener('blur', fadeOutPointer);
    }

    // Observe the hero stage (or canvas container) so rAF pauses automatically when scrolled out of view
    const observeTarget = document.querySelector('[data-bg-observe]') || canvas.parentElement || canvas;
    if ('IntersectionObserver' in window && observeTarget) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          state.inView = visible;
          if (visible) startLoop();
          else stopLoop();
        },
        { threshold: 0.02 }
      );
      observer.observe(observeTarget);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else if (state.inView && !state.reducedMotion) startLoop();
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', (e) => {
        state.reducedMotion = e.matches;
        if (state.reducedMotion) {
          stopLoop();
          pointer.strength = 0;
          pointer.targetStrength = 0;
          renderFrame(0.0);
        } else if (state.inView && !document.hidden) {
          startLoop();
        }
      });
    }

    canvas.addEventListener(
      'webglcontextlost',
      (e) => {
        e.preventDefault();
        stopLoop();
        canvas.classList.remove('is-ready');
      },
      false
    );

    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      },
      { passive: true }
    );

    state.mounted = true;
    state.mountedAfterFcp = true;
    state.backend = isWebGL2 ? 'webgl2' : 'webgl1';

    startTime = performance.now();
    resize();
    canvas.classList.add('is-ready');

    if (state.reducedMotion) {
      renderFrame(0.0);
      state.running = false;
    } else if (state.inView && !document.hidden) {
      startLoop();
    }
  }

  // Strictly defer WebGL initialization until after First Contentful Paint
  const scheduleAfterFcp = () => {
    const startIdle = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(mountShaderBackground, { timeout: 1200 });
      } else {
        setTimeout(mountShaderBackground, 180);
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(startIdle);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleAfterFcp, { once: true });
  } else {
    scheduleAfterFcp();
  }
})();
