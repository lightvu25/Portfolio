"use client";

import { useEffect, useState } from "react";
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BackSide,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusKnotGeometry,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function createFluidPearlTexture(): CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // High-clarity pearl base so refractive dispersion has sharp light/color contrast
    const baseGrad = ctx.createLinearGradient(0, 0, size, size);
    baseGrad.addColorStop(0, "#FFFFFF");
    baseGrad.addColorStop(0.48, "#EFF6FF");
    baseGrad.addColorStop(1, "#F5F3FF");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    // Rich calligraphic fluid bands (inspired by reference orb & glass-main prism palette)
    const drawWaveBand = (
      yBase: number,
      amp: number,
      freq: number,
      width: number,
      stops: [number, string][]
    ) => {
      const grad = ctx.createLinearGradient(0, yBase - amp, size, yBase + amp);
      for (const [o, c] of stops) grad.addColorStop(o, c);
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.filter = "blur(8px)";
      ctx.beginPath();
      for (let x = -40; x <= size + 40; x += 12) {
        const y =
          yBase +
          Math.sin((x / size) * Math.PI * freq) * amp +
          Math.cos((x / size) * Math.PI * (freq * 0.7)) * (amp * 0.4);
        if (x === -40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    drawWaveBand(size * 0.28, 68, 2.2, 74, [
      [0, "rgba(29, 78, 216, 0.88)"],
      [0.5, "rgba(6, 182, 212, 0.85)"],
      [1, "rgba(124, 58, 237, 0.82)"],
    ]);
    drawWaveBand(size * 0.52, 82, 1.8, 62, [
      [0, "rgba(56, 189, 248, 0.9)"],
      [0.45, "rgba(37, 99, 235, 0.88)"],
      [1, "rgba(236, 72, 153, 0.65)"],
    ]);
    drawWaveBand(size * 0.74, 58, 2.5, 58, [
      [0, "rgba(139, 92, 246, 0.82)"],
      [0.55, "rgba(14, 165, 233, 0.88)"],
      [1, "rgba(29, 78, 216, 0.85)"],
    ]);

    // Crisp bright pearl highlight streaks so transmission dispersion creates prismatic separation
    drawWaveBand(size * 0.42, 74, 2.0, 26, [
      [0, "rgba(255, 255, 255, 0.92)"],
      [0.5, "rgba(224, 242, 254, 0.95)"],
      [1, "rgba(255, 255, 255, 0.9)"],
    ]);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createPointSpriteTexture(): CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.5, "rgba(255,255,255,0.92)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new CanvasTexture(canvas);
}

function createCausticShadowTexture(): CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      8,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, "rgba(29, 78, 216, 0.28)");
    g.addColorStop(0.45, "rgba(56, 189, 248, 0.18)");
    g.addColorStop(0.76, "rgba(124, 58, 237, 0.08)");
    g.addColorStop(1, "rgba(15, 35, 95, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function createFibonacciSphereGeometry(
  count: number,
  radius: number
): BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phi = Math.PI * (Math.sqrt(5) - 1);
  const cPrimary = new Color("#1d4ed8");
  const cCyan = new Color("#0284c7");
  const cViolet = new Color("#6366f1");
  const tmp = new Color();

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    const x = Math.cos(theta) * rAtY;
    const z = Math.sin(theta) * rAtY;
    positions[i * 3] = x * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = z * radius;

    const blend = (y + 1) * 0.5;
    if (blend > 0.52) {
      tmp.copy(cPrimary).lerp(cCyan, (blend - 0.52) / 0.48);
    } else {
      tmp.copy(cViolet).lerp(cPrimary, blend / 0.52);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geo;
}

interface OrbKeyframe {
  normX: number;
  normY: number;
  scale: number;
  pointsMix: number;
}

function computeScrollTarget(): OrbKeyframe {
  const isDesktop = window.innerWidth >= 1024;
  const scrollY = window.scrollY;
  const vh = window.innerHeight || 900;
  const probeY = scrollY + vh * 0.5;

  const introEl = document.getElementById("intro");
  const productsEl = document.getElementById("products");
  const pricingEl = document.getElementById("pricing");
  const contactEl = document.getElementById("contact");

  if (!introEl && !productsEl && !pricingEl && !contactEl) {
    return {
      normX: isDesktop ? 0.3 : 0,
      normY: 0.04,
      scale: isDesktop ? 0.85 : 0.72,
      pointsMix: 0.12,
    };
  }

  const anchorOf = (el: HTMLElement | null, fallback: number) =>
    el ? el.offsetTop + Math.min(el.offsetHeight * 0.5, vh * 0.5) : fallback;

  const stops: { y: number; k: OrbKeyframe }[] = [];

  if (introEl) {
    stops.push({
      y: anchorOf(introEl, vh * 0.5),
      k: { normX: 0, normY: 0.01, scale: isDesktop ? 1.02 : 0.78, pointsMix: 0 },
    });
  }

  if (productsEl) {
    stops.push({
      y: anchorOf(productsEl, vh * 0.35),
      k: {
        normX: isDesktop ? -0.35 : 0,
        normY: isDesktop ? 0.01 : 0.06,
        scale: isDesktop ? 1.38 : 0.84,
        pointsMix: 1.0,
      },
    });
  }

  if (pricingEl) {
    stops.push({
      y: anchorOf(pricingEl, vh * 0.35),
      k: {
        normX: isDesktop ? 0.36 : 0,
        normY: 0.01,
        scale: isDesktop ? 1.42 : 0.84,
        pointsMix: 1.0,
      },
    });
  }

  if (!introEl && !productsEl && !pricingEl && contactEl) {
    stops.push({
      y: vh * 0.35,
      k: {
        normX: isDesktop ? 0.34 : 0,
        normY: 0.04,
        scale: isDesktop ? 1.18 : 0.78,
        pointsMix: 1.0,
      },
    });
  }

  if (contactEl) {
    stops.push({
      y: anchorOf(contactEl, vh * 1.35),
      k: {
        normX: 0,
        normY: 0.0,
        scale: isDesktop ? 0.96 : 0.74,
        pointsMix: 0,
      },
    });
  }

  if (stops.length === 0) {
    return {
      normX: 0,
      normY: 0.01,
      scale: isDesktop ? 1.02 : 0.78,
      pointsMix: 0,
    };
  }

  if (probeY <= stops[0].y) return stops[0].k;
  if (probeY >= stops[stops.length - 1].y) return stops[stops.length - 1].k;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (probeY >= a.y && probeY <= b.y) {
      const span = Math.max(b.y - a.y, 1);
      const raw = (probeY - a.y) / span;
      const tClamped = MathUtils.clamp((raw - 0.08) / 0.84, 0, 1);
      const t = tClamped * tClamped * (3 - 2 * tClamped);
      return {
        normX: MathUtils.lerp(a.k.normX, b.k.normX, t),
        normY: MathUtils.lerp(a.k.normY, b.k.normY, t),
        scale: MathUtils.lerp(a.k.scale, b.k.scale, t),
        pointsMix: MathUtils.lerp(a.k.pointsMix, b.k.pointsMix, t),
      };
    }
  }

  return stops[0].k;
}

/**
 * Full-viewport scroll-tracked 3D Dispersion Glass Orb + Sapphire Point Sphere:
 * - Centered crystal glass orb at `#intro`, glides left & morphs into the sapphire
 *   constellation globe at `#products`, glides right as the sapphire globe at `#pricing`,
 *   and returns to center crystal glass orb at `#contact`.
 */
export function GlassOrbStage() {
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-ws-orb-stage]");
    const canvas = document.querySelector<HTMLCanvasElement>("[data-ws-orb-canvas]");
    if (!stage || !canvas) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const id = window.requestAnimationFrame(() => setWebglFailed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5)
    );
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      36,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 6.2);

    const pmrem = new PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const ambient = new AmbientLight("#ffffff", 0.9);
    const keyLight = new DirectionalLight("#ffffff", 2.0);
    keyLight.position.set(-2.5, 3.2, 4.5);
    const rimCobalt = new PointLight("#2563eb", 5.2, 16);
    rimCobalt.position.set(3.2, -1.6, 2.4);
    const rimCyan = new PointLight("#38bdf8", 4.2, 16);
    rimCyan.position.set(-3.4, -2.0, 2.6);
    scene.add(ambient, keyLight, rimCobalt, rimCyan);

    const orbRoot = new Group();
    scene.add(orbRoot);

    // 1. Opaque fluid iridescent pearl core (radius 0.74 so outer crystal shell refracts & disperses it!)
    // MUST have transparent: false so Three.js renderTransmissionPass() captures it into transmissionRenderTarget.
    const fluidTex = createFluidPearlTexture();
    const coreGeo = new SphereGeometry(
      0.74,
      isMobile ? 32 : 48,
      isMobile ? 24 : 36
    );
    const coreMat = new MeshStandardMaterial({
      map: fluidTex,
      emissiveMap: fluidTex,
      emissive: new Color("#ffffff"),
      emissiveIntensity: 0.78,
      roughness: 0.16,
      metalness: 0.04,
      transparent: false,
      opacity: 1,
    });
    const coreMesh = new Mesh(coreGeo, coreMat);
    orbRoot.add(coreMesh);

    // Sculpted cobalt/cyan/violet torus knot slightly protruding into the clear margin for crisp chromatic bevel fringes
    const ribbonGeo = new TorusKnotGeometry(
      0.56,
      0.13,
      isMobile ? 72 : 120,
      20,
      2,
      3
    );
    const ribbonMat = new MeshPhysicalMaterial({
      color: new Color("#1d4ed8"),
      emissive: new Color("#0ea5e9"),
      emissiveIntensity: 0.55,
      roughness: 0.12,
      metalness: 0.15,
      iridescence: 1.0,
      iridescenceIOR: 1.42,
      iridescenceThicknessMinimum: 140,
      iridescenceThicknessMaximum: 520,
      transparent: false,
      opacity: 1,
    });
    const ribbonMesh = new Mesh(ribbonGeo, ribbonMat);
    orbRoot.add(ribbonMesh);

    // 2. Outer refractive dispersion crystal lens shell
    const wobbleUniform = { value: 0 };
    const shellGeo = new IcosahedronGeometry(1.02, isMobile ? 22 : 34);
    const shellMat = new MeshPhysicalMaterial({
      color: new Color("#ffffff"),
      transmission: 1,
      opacity: 1,
      ior: 1.5,
      thickness: 1.55,
      dispersion: 7.2,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessMinimum: 180,
      iridescenceThicknessMaximum: 560,
      attenuationColor: new Color("#dbeafe"),
      attenuationDistance: 3.6,
      transparent: true,
    });
    shellMat.onBeforeCompile = (shader) => {
      shader.uniforms.uOrbTime = wobbleUniform;
      shader.vertexShader =
        "uniform float uOrbTime;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          float w1 = sin(position.x * 3.1 + uOrbTime * 1.1) * cos(position.y * 2.7 - uOrbTime * 0.9);
          transformed += normal * (w1 * 0.016);`
        );
    };
    const shellMesh = new Mesh(shellGeo, shellMat);
    orbRoot.add(shellMesh);

    // 2b. Subtle Prismatic Edge Rim Halo (gives bright spectral contour on light background)
    const rimHaloUniform = { value: 1.0 };
    const rimGeo = new SphereGeometry(1.035, 36, 28);
    const rimMat = new ShaderMaterial({
      uniforms: { uVis: rimHaloUniform },
      vertexShader: `
        varying vec3 vNormalDir;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalDir = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormalDir;
        varying vec3 vViewDir;
        uniform float uVis;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormalDir, -vViewDir), 0.0), 3.4);
          vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.39, 0.40, 0.95), vNormalDir.x * 0.5 + 0.5);
          gl_FragColor = vec4(col, fresnel * 0.42 * uVis);
        }
      `,
      side: BackSide,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const rimMesh = new Mesh(rimGeo, rimMat);
    orbRoot.add(rimMesh);

    // 3. Sapphire Particle Constellation Globe (`#pricing` dotted mode)
    const pointCount = isMobile ? 2800 : 5200;
    const pointsGeo = createFibonacciSphereGeometry(pointCount, 1.04);
    const pointSprite = createPointSpriteTexture();
    const pointsMat = new PointsMaterial({
      size: isMobile ? 0.044 : 0.038,
      map: pointSprite,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const pointsMesh = new Points(pointsGeo, pointsMat);
    orbRoot.add(pointsMesh);

    // 4. Soft chromatic shadow beneath the hero orb
    const shadowTex = createCausticShadowTexture();
    const shadowGeo = new PlaneGeometry(2.85, 0.72);
    const shadowMat = new MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const shadowMesh = new Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -1.34, -0.35);
    orbRoot.add(shadowMesh);

    let pointerX = 0;
    let pointerY = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocitySpin = 0;

    const current: OrbKeyframe = { ...computeScrollTarget() };
    let target: OrbKeyframe = { ...current };
    let rafId = 0;
    let lastTime = performance.now();

    const syncTransform = (dt: number, elapsedSec: number) => {
      wobbleUniform.value = elapsedSec;

      const k = 1 - Math.exp(-Math.min(dt, 0.05) * 6.5);
      current.normX = MathUtils.lerp(current.normX, target.normX, k);
      current.normY = MathUtils.lerp(current.normY, target.normY, k);
      current.scale = MathUtils.lerp(current.scale, target.scale, k);
      current.pointsMix = MathUtils.lerp(current.pointsMix, target.pointsMix, k);

      const halfH =
        Math.tan(MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      const halfW = halfH * camera.aspect;

      orbRoot.position.x = current.normX * (halfW * 2);
      orbRoot.position.y = current.normY * (halfH * 2);

      const entranceScale = reducedMotion
        ? 1
        : Math.min(1, 0.78 + elapsedSec * 0.45);
      orbRoot.scale.setScalar(current.scale * entranceScale);

      // Cross-fade cleanly between opaque-backed crystal orb (always opaque inner core for transmissionPass) and particle globe
      const glassWeight = MathUtils.clamp(1 - current.pointsMix / 0.72, 0, 1);
      const glassVisible = glassWeight > 0.03;
      const innerScale = glassVisible
        ? MathUtils.smoothstep(glassWeight, 0.03, 1.0)
        : 0.001;

      coreMesh.scale.setScalar(innerScale);
      ribbonMesh.scale.setScalar(innerScale);
      shellMesh.scale.setScalar(0.5 + 0.5 * glassWeight);
      shellMat.opacity = glassWeight;
      rimHaloUniform.value = glassWeight;

      shellMesh.visible = glassVisible;
      coreMesh.visible = glassVisible;
      ribbonMesh.visible = glassVisible;
      rimMesh.visible = glassVisible;

      pointsMat.opacity = MathUtils.clamp((current.pointsMix - 0.12) * 1.12, 0, 0.94);
      pointsMesh.visible = current.pointsMix > 0.14;

      const shadowVis = Math.max(
        0,
        1 - Math.abs(current.normX) * 2.4 - current.pointsMix
      );
      shadowMat.opacity = 0.9 * shadowVis;

      scrollVelocitySpin *= Math.exp(-Math.min(dt, 0.05) * 4.2);
      const baseSpin = reducedMotion ? 0 : elapsedSec * 0.24;

      coreMesh.rotation.y = baseSpin * 1.25 + scrollVelocitySpin + pointerX * 0.35;
      coreMesh.rotation.x = Math.sin(elapsedSec * 0.45) * 0.16 + pointerY * 0.25;
      ribbonMesh.rotation.y = -baseSpin * 0.95 + scrollVelocitySpin * 0.8;
      ribbonMesh.rotation.z = elapsedSec * 0.32;
      pointsMesh.rotation.y =
        baseSpin * 0.65 + scrollVelocitySpin * 0.5 + pointerX * 0.28;
      pointsMesh.rotation.x = 0.18 + pointerY * 0.22;

      stage.dataset.orbX = current.normX.toFixed(3);
      stage.dataset.orbMode = current.pointsMix > 0.5 ? "points" : "glass";
      stage.dataset.orbPointsMix = current.pointsMix.toFixed(3);
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      const dy = nextY - lastScrollY;
      lastScrollY = nextY;
      scrollVelocitySpin = MathUtils.clamp(
        scrollVelocitySpin + dy * 0.0022,
        -1.2,
        1.2
      );
      target = computeScrollTarget();
      if (reducedMotion) {
        Object.assign(current, target);
        syncTransform(0.016, 0);
        renderer.render(scene, camera);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, w < 768 ? 1 : 1.5)
      );
      renderer.setSize(w, h, false);
      target = computeScrollTarget();
      if (reducedMotion) {
        Object.assign(current, target);
        syncTransform(0.016, 0);
        renderer.render(scene, camera);
      }
    };

    const renderLoop = (now: number) => {
      if (!document.hidden) {
        const dt = (now - lastTime) * 0.001;
        lastTime = now;
        target = computeScrollTarget();
        syncTransform(dt, now * 0.001);
        renderer.render(scene, camera);
      } else {
        lastTime = now;
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    target = computeScrollTarget();
    Object.assign(current, target);
    syncTransform(0.016, 0);
    renderer.render(scene, camera);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      ribbonGeo.dispose();
      ribbonMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      fluidTex.dispose();
      pointSprite.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-ws-orb-stage=""
      data-orb-x="0.000"
      data-orb-mode="glass"
      data-orb-points-mix="0.000"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {!webglFailed ? (
        <canvas
          data-ws-orb-canvas=""
          className="block h-full w-full"
        />
      ) : (
        <div
          data-ws-orb-fallback=""
          className="absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-85"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #ffffff 0%, #bfdbfe 35%, #38bdf8 62%, #1d4ed8 100%)",
            boxShadow:
              "inset 0 12px 36px rgba(255,255,255,0.9), 0 30px 70px -15px rgba(29,78,216,0.38)",
          }}
        />
      )}
    </div>
  );
}
