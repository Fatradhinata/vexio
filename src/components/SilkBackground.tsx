"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_baseColor;
  uniform vec3 u_midColor;
  uniform vec3 u_accentColor;

  float silkWave(vec2 p, float t) {
    float w1 = sin(p.x * 2.6 + t * 0.45 + sin(p.y * 1.8 - t * 0.3));
    float w2 = cos(p.y * 2.2 - t * 0.35 + sin(p.x * 2.1 + t * 0.25));
    float w3 = sin((p.x + p.y) * 3.1 + t * 0.25);
    return (w1 * 0.45 + w2 * 0.35 + w3 * 0.20);
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * 2.0;

    float t = u_time * 0.6;
    float h = silkWave(p, t);

    float eps = 0.02;
    float hx = silkWave(p + vec2(eps, 0.0), t) - h;
    float hy = silkWave(p + vec2(0.0, eps), t) - h;
    vec3 normal = normalize(vec3(-hx * 6.0, -hy * 6.0, 1.0));

    vec3 lightDir = normalize(vec3(0.4, 0.6, 0.8));
    float diffuse = max(dot(normal, lightDir), 0.0);
    float sheen = pow(max(dot(reflect(-lightDir, normal), vec3(0.0, 0.0, 1.0)), 0.0), 10.0);

    vec3 color = mix(u_baseColor, u_midColor, smoothstep(-0.6, 0.8, h));
    color += u_accentColor * diffuse * 0.22;
    color += (u_accentColor * 0.6 + vec3(0.4)) * sheen * 0.35;

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface SilkBackgroundProps {
  variant?: "login" | "register";
}

export default function SilkBackground({ variant = "login" }: SilkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const baseLoc = gl.getUniformLocation(program, "u_baseColor");
    const midLoc = gl.getUniformLocation(program, "u_midColor");
    const accentLoc = gl.getUniformLocation(program, "u_accentColor");

    const colors =
      variant === "register"
        ? {
            base: [0.04, 0.07, 0.09],
            mid: [0.07, 0.19, 0.24],
            accent: [0.22, 0.72, 0.85],
          }
        : {
            base: [0.05, 0.06, 0.09],
            mid: [0.10, 0.17, 0.27],
            accent: [0.34, 0.69, 1.0],
          };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform3fv(baseLoc, colors.base);
      gl.uniform3fv(midLoc, colors.mid);
      gl.uniform3fv(accentLoc, colors.accent);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [variant]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#0C0C0C]">
      <canvas
        ref={canvasRef}
        className="w-full h-full block blur-[3px] scale-105 opacity-95"
      />
      <div className="absolute inset-0 bg-black/35" />
    </div>
  );
}
