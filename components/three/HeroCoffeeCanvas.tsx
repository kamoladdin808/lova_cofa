'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroCoffeeCanvasProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

/** Вершинный шейдер для жидкой кофейной поверхности с мягкой волной */
const liquidVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uPointer * 0.5 + 0.5);
    float ripple = sin(dist * 18.0 - uTime * 3.0) * exp(-dist * 3.5) * 0.14;
    pos.z += ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

/**
 * Фрагментный шейдер «жидкий кофе»:
 * смешивает тёмный эспрессо (#1A0F0A), карамель (#D98E32), крема (#F3E6D3)
 * и ягодный блик (#E4572E), реагируя на движение курсора.
 */
const liquidFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;

  // Компактный 2D-шум без внешних текстур
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 pointerUv = uPointer * 0.5 + 0.5;
    float dist = distance(uv, pointerUv);

    vec2 swirl = vec2(
      fbm(uv * 2.8 + vec2(uTime * 0.08, -uTime * 0.06)),
      fbm(uv * 3.1 + vec2(-uTime * 0.07, uTime * 0.09))
    );

    float flow = fbm(uv * 2.4 + swirl * 1.45 - vec2(0.0, uTime * 0.05));
    float pointerHighlight = exp(-dist * 4.2);

    vec3 espresso = vec3(0.102, 0.059, 0.039);
    vec3 caramel = vec3(0.851, 0.557, 0.196);
    vec3 crema = vec3(0.953, 0.902, 0.827);
    vec3 berry = vec3(0.894, 0.341, 0.180);

    vec3 color = mix(espresso, caramel, smoothstep(0.32, 0.72, flow));
    color = mix(color, crema, smoothstep(0.68, 0.94, flow) * 0.65);
    color += berry * pointerHighlight * 0.24;
    color += caramel * pointerHighlight * 0.22;

    // Виньетка к краям экрана для читаемости типографики
    float vignette = smoothstep(0.95, 0.22, distance(uv, vec2(0.5)));
    color *= mix(0.45, 1.0, vignette);

    gl_FragColor = vec4(color, 0.92);
  }
`;

/** Шейдер полупрозрачного пара над чашкой */
const steamVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.x += sin(pos.y * 2.5 - uTime * 1.8) * 0.16 * uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const steamFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float n = noise(vec2(uv.x * 4.5, uv.y * 3.5 - uTime * 0.85));
    float n2 = noise(vec2(uv.x * 7.0 + 1.4, uv.y * 5.0 - uTime * 1.25));
    float wisps = smoothstep(0.32, 0.85, n * 0.6 + n2 * 0.4);
    float edgeFade = smoothstep(0.0, 0.35, uv.x) * smoothstep(1.0, 0.65, uv.x);
    float heightFade = smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.15, uv.y);
    float alpha = wisps * edgeFade * heightFade * 0.34;
    gl_FragColor = vec4(0.953, 0.902, 0.827, alpha);
  }
`;

function LiquidCoffeeBackdrop({ reducedMotion }: { reducedMotion: boolean }) {
  const { pointer, viewport } = useThree();
  const smoothPointer = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (!reducedMotion) {
      uniforms.uTime.value += delta;
    }
    smoothPointer.current.lerp(pointer, 0.07);
    uniforms.uPointer.value.copy(smoothPointer.current);
  });

  return (
    <mesh position={[0, 0, -2.8]} scale={[viewport.width * 1.45, viewport.height * 1.45, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

function EspressoCupAndSteam({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const cupGroupRef = useRef<THREE.Group | null>(null);
  const { pointer } = useThree();

  const steamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!reducedMotion) {
      steamUniforms.uTime.value += delta;
    }
    if (cupGroupRef.current && !reducedMotion) {
      const t = state.clock.elapsedTime;
      cupGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        cupGroupRef.current.rotation.y,
        pointer.x * 0.25 + Math.sin(t * 0.4) * 0.08,
        0.05,
      );
      cupGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        cupGroupRef.current.rotation.x,
        0.24 - pointer.y * 0.12,
        0.05,
      );
    }
  });

  return (
    <group ref={cupGroupRef} position={[0, isMobile ? -0.35 : -0.45, 0]} scale={isMobile ? 0.8 : 1}>
      {/* Керамическая чашка из тёмной матовой глины для контраста с типографикой */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[1.05, 0.72, 1.28, 36]} />
        <meshStandardMaterial color="#24130C" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Поверхность кофе с крема внутри чашки */}
      <mesh position={[0, 0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.96, 36]} />
        <meshStandardMaterial color="#D98E32" roughness={0.22} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.585, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.36, 0.78, 32]} />
        <meshStandardMaterial color="#3E1D11" roughness={0.4} />
      </mesh>

      {/* Ручка чашки */}
      <mesh position={[1.02, 0.06, 0]} rotation={[0, 0, -0.15]}>
        <torusGeometry args={[0.36, 0.085, 16, 32, Math.PI * 1.15]} />
        <meshStandardMaterial color="#2C1810" roughness={0.5} />
      </mesh>

      {/* Блюдце */}
      <mesh position={[0, -0.72, 0]}>
        <cylinderGeometry args={[1.45, 1.05, 0.12, 40]} />
        <meshStandardMaterial color="#2C1810" roughness={0.45} metalness={0.15} />
      </mesh>

      {/* Шейдер пара (на мобильных отключён ради стабильных 60fps) */}
      {!isMobile && !reducedMotion && (
        <mesh position={[0, 1.75, 0]}>
          <planeGeometry args={[2.1, 2.4, 16, 24]} />
          <shaderMaterial
            vertexShader={steamVertexShader}
            fragmentShader={steamFragmentShader}
            uniforms={steamUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

interface BeanState {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotSpeed: THREE.Vector3;
  scale: number;
}

/**
 * Лёгкая физическая симуляция падающих и отскакивающих кофейных зёрен
 * без внешнего физического движка.
 */
function FallingBeans({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const { pointer, viewport } = useThree();

  const beans = useMemo<BeanState[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      pos: new THREE.Vector3(
        ((i % 7) - 3) * 1.1 + (Math.random() - 0.5) * 0.8,
        2.2 + Math.random() * 5.2,
        -0.5 + (Math.random() - 0.5) * 2.2,
      ),
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 0.35,
        -Math.random() * 1.2,
        (Math.random() - 0.5) * 0.25,
      ),
      rot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0),
      rotSpeed: new THREE.Vector3(
        (Math.random() - 0.5) * 2.4,
        (Math.random() - 0.5) * 2.4,
        (Math.random() - 0.5) * 1.8,
      ),
      scale: 0.14 + Math.random() * 0.09,
    }));
  }, [count]);

  useFrame((_, rawDelta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(rawDelta, 0.04);
    const pointerWorldX = (pointer.x * viewport.width) / 2;
    const pointerWorldY = (pointer.y * viewport.height) / 2;
    const floorY = -2.2;

    for (let i = 0; i < beans.length; i++) {
      const b = beans[i];
      if (!reducedMotion) {
        // Гравитация
        b.vel.y -= 4.2 * dt;
        b.pos.addScaledVector(b.vel, dt);

        // Отскок от нижнего уровня сцены
        if (b.pos.y < floorY) {
          b.pos.y = floorY;
          b.vel.y = Math.abs(b.vel.y) * 0.58 + 0.8;
          b.vel.x += (Math.random() - 0.5) * 0.6;
        }

        // Реакция на близость курсора
        const dx = b.pos.x - pointerWorldX;
        const dy = b.pos.y - pointerWorldY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 2.2 && d2 > 0.001) {
          const force = (1 - d2 / 2.2) * 3.5 * dt;
          b.vel.x += (dx / Math.sqrt(d2)) * force;
          b.vel.y += (dy / Math.sqrt(d2)) * force + 0.15 * dt;
        }

        // Перезапуск зёрен, улетевших за пределы кадра
        if (Math.abs(b.pos.x) > viewport.width * 0.7 || b.pos.y > 7.5) {
          b.pos.set((Math.random() - 0.5) * viewport.width * 0.8, 4.8 + Math.random() * 2, (Math.random() - 0.5) * 2);
          b.vel.set((Math.random() - 0.5) * 0.4, -0.5, 0);
        }

        b.rot.x += b.rotSpeed.x * dt;
        b.rot.y += b.rotSpeed.y * dt;
        b.rot.z += b.rotSpeed.z * dt;
      }

      dummy.position.copy(b.pos);
      dummy.rotation.copy(b.rot);
      dummy.scale.set(b.scale, b.scale * 1.38, b.scale * 0.78);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 14, 12]} />
      <meshStandardMaterial color="#3B1D10" roughness={0.55} metalness={0.12} />
    </instancedMesh>
  );
}

/** 3D-сцена первого экрана на React Three Fiber */
export default function HeroCoffeeCanvas({
  isMobile,
  reducedMotion,
}: HeroCoffeeCanvasProps) {
  const beanCount = isMobile ? 10 : 24;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.4, 5.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} color="#F3E6D3" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#D98E32" />
      <pointLight position={[-4, -1, 3]} intensity={1.3} color="#E4572E" />

      <LiquidCoffeeBackdrop reducedMotion={reducedMotion} />
      <EspressoCupAndSteam isMobile={isMobile} reducedMotion={reducedMotion} />
      <FallingBeans count={beanCount} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

