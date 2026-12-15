"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import heightmap from "@/data/nerHeightmap.json";
import { riskColor } from "@/data/landslide";
import type { WebGLTier } from "@/lib/webglCapability";

const HM_W = heightmap.width;
const HM_H = heightmap.height;
const HM = heightmap.data as number[];
const BOUNDS = heightmap.bounds;

/** Bilinear sample of the committed NER heightmap (0 = north-west). */
function sampleHeightmap(u: number, v: number): number {
  const x = Math.max(0, Math.min(1, u)) * (HM_W - 1);
  const y = Math.max(0, Math.min(1, v)) * (HM_H - 1);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(HM_W - 1, x0 + 1);
  const y1 = Math.min(HM_H - 1, y0 + 1);
  const fx = x - x0;
  const fy = y - y0;
  const a = HM[y0 * HM_W + x0];
  const b = HM[y0 * HM_W + x1];
  const c = HM[y1 * HM_W + x0];
  const d = HM[y1 * HM_W + x1];
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

const PLANE_W = 6.8;
const PLANE_D = 5.4;

function terrainHeight(x: number, z: number): number {
  const u = x / PLANE_W + 0.5;
  const v = z / PLANE_D + 0.5;
  return (sampleHeightmap(u, v) - 0.38) * 2.6;
}

function project(lat: number, lon: number): { x: number; z: number } {
  const u = (lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west);
  const v = (BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south);
  return { x: (u - 0.5) * PLANE_W, z: (v - 0.5) * PLANE_D };
}


const terrainVertexShader = /* glsl */ `
  attribute float aSlope;

  varying float vHeight;
  varying float vSlope;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  void main() {
    vHeight = position.y;
    vSlope = aSlope;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const terrainFragmentShader = /* glsl */ `
  uniform vec3 uPaper;
  uniform vec3 uMoss;
  uniform vec3 uContour;
  uniform vec3 uSignal;
  uniform vec3 uInk;
  uniform vec2 uPointer;
  uniform float uRainAccum;

  varying float vHeight;
  varying float vSlope;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  void main() {
    // Moving directional light steered by cursor
    vec3 lightDir = normalize(vec3(uPointer.x * 1.8, 1.65, uPointer.y * 1.8 + 0.8));
    float diffuse = max(dot(normalize(vNormalDir), lightDir), 0.0);

    // Elevation tint from valley paper -> mossy ridge
    float elev = clamp((vHeight + 0.6) / 1.8, 0.0, 1.0);
    vec3 baseColor = mix(uPaper, uMoss, 0.16 + elev * 0.34);
    baseColor = mix(baseColor, uInk, 0.04 * (1.0 - diffuse));
    baseColor += diffuse * 0.07;

    // Topographic contour lines
    float bands = vHeight * 11.5;
    float distToLine = abs(fract(bands) - 0.5);
    float contourLine = smoothstep(0.055, 0.015, distToLine);
    float majorLine = smoothstep(0.065, 0.018, abs(fract(vHeight * 2.875) - 0.5));
    baseColor = mix(baseColor, uContour, contourLine * 0.42 + majorLine * 0.28);

    // Risk metaphor: high slope + scroll-driven accumulated rainfall -> signal glow
    float riskFactor = clamp(vSlope * 0.78 + uRainAccum * 0.48 - 0.36, 0.0, 1.0);
    float glow = smoothstep(0.18, 0.85, riskFactor);
    baseColor = mix(baseColor, uSignal, glow * 0.78);

    // Subtle cursor spotlight on terrain surface
    float spotDist = length(vWorldPos.xz - uPointer * vec2(2.6, 2.0));
    float spot = smoothstep(2.4, 0.0, spotDist) * 0.09;
    baseColor += vec3(spot);

    // Fade edges cleanly into survey frame
    float edgeFade = smoothstep(3.8, 2.45, max(abs(vWorldPos.x), abs(vWorldPos.z) * 1.15));
    gl_FragColor = vec4(baseColor, edgeFade);

    #include <colorspace_fragment>
  }
`;

const rainVertexShader = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uSpeed;
  uniform vec2 uWind;
  uniform float uPixelRatio;

  varying float vSeed;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;

    float cycle = fract(aSeed + uTime * (0.45 + uSpeed * 0.55));
    pos.y = 3.2 - cycle * 4.2;
    pos.x += uWind.x * cycle * 0.85;
    pos.z += uWind.y * cycle * 0.55;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (1.6 + aSeed * 1.4) * uPixelRatio * (5.2 / max(1.0, -mvPosition.z));
  }
`;

const rainFragmentShader = /* glsl */ `
  uniform vec3 uRainColor;
  uniform float uOpacity;
  varying float vSeed;

  void main() {
    vec2 coord = gl_PointCoord - 0.5;
    // Slight vertical streak shape
    float dist = length(vec2(coord.x * 1.8, coord.y * 0.85));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, dist) * (0.35 + vSeed * 0.45) * uOpacity;
    gl_FragColor = vec4(uRainColor, alpha);

    #include <colorspace_fragment>
  }
`;

type SceneColors = {
  paper: string;
  moss: string;
  contour: string;
  signal: string;
  ink: string;
};

export type TerrainPin = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  risk: number;
};

function createTerrainGeometry(segments: number) {
  const width = 6.8;
  const depth = 5.4;
  const geo = new THREE.PlaneGeometry(width, depth, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const slopes = new Float32Array(pos.count);
  const eps = 0.08;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = terrainHeight(x, z);
    pos.setY(i, y);

    const dx = (terrainHeight(x + eps, z) - terrainHeight(x - eps, z)) / (2 * eps);
    const dz = (terrainHeight(x, z + eps) - terrainHeight(x, z - eps)) / (2 * eps);
    const grad = Math.hypot(dx, dz);
    slopes[i] = Math.min(1, grad / 1.15);
  }

  geo.setAttribute("aSlope", new THREE.BufferAttribute(slopes, 1));
  geo.computeVertexNormals();
  return geo;
}

function createRainGeometry(count: number) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    // Deterministic spread using golden ratio / low-discrepancy
    const rx = ((i * 0.61803398875) % 1) * 6.4 - 3.2;
    const rz = ((i * 0.38196601125) % 1) * 4.8 - 2.4;
    positions[i * 3] = rx;
    positions[i * 3 + 1] = 1.5;
    positions[i * 3 + 2] = rz;
    seeds[i] = ((i * 0.7548776662) % 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  return geo;
}

function NorthEastTerrain({
  tier,
  colors,
  rainfall,
  pins,
  selectedId,
  onSelect,
}: {
  tier: Exclude<WebGLTier, "off">;
  colors: SceneColors;
  rainfall: number;
  pins: TerrainPin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { gl } = useThree();
  const terrainMatRef = useRef<THREE.ShaderMaterial>(null);
  const rainMatRef = useRef<THREE.ShaderMaterial>(null);
  const pointerTarget = useRef(new THREE.Vector2(0.15, 0.1));
  const pointerLive = useRef(new THREE.Vector2(0.15, 0.1));
  const rainfallRef = useRef(rainfall);
  useEffect(() => {
    rainfallRef.current = rainfall;
  }, [rainfall]);

  const segments = tier === "high" ? 72 : 52;
  const rainCount = tier === "high" ? 900 : 520;

  const terrainGeo = useMemo(() => createTerrainGeometry(segments), [segments]);
  const rainGeo = useMemo(() => createRainGeometry(rainCount), [rainCount]);

  const terrainUniforms = useMemo(
    () => ({
      uPaper: { value: new THREE.Color(colors.paper) },
      uMoss: { value: new THREE.Color(colors.moss) },
      uContour: { value: new THREE.Color(colors.contour) },
      uSignal: { value: new THREE.Color(colors.signal) },
      uInk: { value: new THREE.Color(colors.ink) },
      uPointer: { value: new THREE.Vector2(0.15, 0.1) },
      uRainAccum: { value: 0.55 },
    }),
    [colors],
  );

  const rainUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: 0.25 },
      uWind: { value: new THREE.Vector2(0.15, 0.08) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uRainColor: { value: new THREE.Color(colors.moss) },
      uOpacity: { value: 0.5 },
    }),
    [colors.moss],
  );

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerTarget.current.set(nx, ny);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [gl]);

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      rainGeo.dispose();
    };
  }, [rainGeo, terrainGeo]);

  useEffect(() => {
    const tm = terrainMatRef.current;
    const rm = rainMatRef.current;
    return () => {
      tm?.dispose();
      rm?.dispose();
    };
  }, [rainUniforms, terrainUniforms]);

  useFrame((state) => {
    pointerLive.current.lerp(pointerTarget.current, 0.06);
    const rainAmount = rainfallRef.current / 100;

    state.camera.position.set(pointerLive.current.x * 0.3, 3.1, 4.65);
    state.camera.lookAt(0, 0.05, 0);

    if (terrainMatRef.current) {
      terrainMatRef.current.uniforms.uPointer.value.copy(pointerLive.current);
      terrainMatRef.current.uniforms.uRainAccum.value = rainAmount;
    }

    if (rainMatRef.current) {
      rainMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      rainMatRef.current.uniforms.uSpeed.value = 0.2 + rainAmount * 0.9;
      rainMatRef.current.uniforms.uWind.value.set(
        pointerLive.current.x * 0.75,
        pointerLive.current.y * 0.35,
      );
      rainMatRef.current.uniforms.uOpacity.value = 0.15 + rainAmount * 0.7;
    }
  });

  return (
    <group>
      <mesh geometry={terrainGeo} receiveShadow>
        <shaderMaterial
          ref={terrainMatRef}
          vertexShader={terrainVertexShader}
          fragmentShader={terrainFragmentShader}
          uniforms={terrainUniforms}
          transparent
        />
      </mesh>
      <points geometry={rainGeo} frustumCulled={false}>
        <shaderMaterial
          ref={rainMatRef}
          vertexShader={rainVertexShader}
          fragmentShader={rainFragmentShader}
          uniforms={rainUniforms}
          transparent
          depthWrite={false}
        />
      </points>

      {pins.map((pin) => {
        const { x, z } = project(pin.lat, pin.lon);
        const y = terrainHeight(x, z) + 0.05;
        const selected = selectedId === pin.id;
        const color = riskColor(pin.risk);
        return (
          <group
            key={pin.id}
            position={[x, y, z]}
            onClick={(event) => {
              event.stopPropagation();
              onSelect(pin.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "";
            }}
          >
            <mesh position={[0, 0.05, 0]}>
              <sphereGeometry args={[selected ? 0.075 : 0.05, 16, 16]} />
              <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.006, 0.006, 0.34, 6]} />
              <meshBasicMaterial color={color} transparent opacity={0.6} />
            </mesh>
            {selected ? (
              <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.1, 0.125, 32]} />
                <meshBasicMaterial
                  color={color}
                  transparent
                  opacity={0.75}
                  side={THREE.DoubleSide}
                />
              </mesh>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}

export default function TerrainScene({
  tier,
  colors,
  paused,
  rainfall,
  pins,
  selectedId,
  onSelect,
}: {
  tier: Exclude<WebGLTier, "off">;
  colors: SceneColors;
  paused: boolean;
  rainfall: number;
  pins: TerrainPin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.75]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 3.1, 4.65], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <NorthEastTerrain
        tier={tier}
        colors={colors}
        rainfall={rainfall}
        pins={pins}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    </Canvas>
  );
}
