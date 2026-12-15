"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  UNSCROLL_EDGES,
  UNSCROLL_NODES,
  type MovieNode,
} from "@/data/unscrollGraph";

type CloudColors = {
  ink: string;
  moss: string;
  contour: string;
  signal: string;
  paper: string;
};

function MovieForceGraph({ colors }: { colors: CloudColors }) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lineGeoRef = useRef<THREE.BufferGeometry>(null);

  const indexById = useMemo(
    () => new Map(UNSCROLL_NODES.map((node, index) => [node.id, index])),
    [],
  );

  const neighborMap = useMemo(() => {
    const map = new Map<number, Set<number>>();
    UNSCROLL_NODES.forEach((n) => map.set(n.id, new Set()));
    UNSCROLL_EDGES.forEach((e) => {
      map.get(e.from)?.add(e.to);
      map.get(e.to)?.add(e.from);
    });
    return map;
  }, []);

  const livePositionsRef = useRef<THREE.Vector3[]>(
    UNSCROLL_NODES.map(
      (n) => new THREE.Vector3(n.anchor[0], n.anchor[1], n.anchor[2]),
    ),
  );

  const restPositions = useMemo(
    () =>
      UNSCROLL_NODES.map(
        (n) => new THREE.Vector3(n.anchor[0], n.anchor[1], n.anchor[2]),
      ),
    [],
  );

  const initialEdgeGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(UNSCROLL_EDGES.length * 6);
    const col = new Float32Array(UNSCROLL_EDGES.length * 6);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, []);

  const mossColor = useMemo(() => new THREE.Color(colors.moss), [colors.moss]);
  const contourColor = useMemo(
    () => new THREE.Color(colors.contour),
    [colors.contour],
  );
  const signalColor = useMemo(
    () => new THREE.Color(colors.signal),
    [colors.signal],
  );
  // Idle nodes must read against both the ink and paper backgrounds.
  const idleColor = useMemo(
    () =>
      mossColor
        .clone()
        .lerp(new THREE.Color(colors.ink), 0.22),
    [mossColor, colors.ink],
  );
  const edgeColor = useMemo(
    () => contourColor.clone().lerp(idleColor, 0.62),
    [contourColor, idleColor],
  );

  useEffect(() => {
    lineGeoRef.current = initialEdgeGeometry;
    return () => {
      initialEdgeGeometry.dispose();
    };
  }, [initialEdgeGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const hoveredIdx = hoveredId !== null ? indexById.get(hoveredId) : undefined;
    const activeNeighbors =
      hoveredId !== null ? neighborMap.get(hoveredId) : undefined;
    const livePositions = livePositionsRef.current;

    for (let i = 0; i < UNSCROLL_NODES.length; i += 1) {
      const node = UNSCROLL_NODES[i];
      const target = restPositions[i].clone();

      // Gentle ambient drift
      target.x += Math.sin(t * 0.45 + i * 0.7) * 0.04;
      target.y += Math.cos(t * 0.38 + i * 0.9) * 0.04;

      // Pull connected neighbours closer to the hovered node
      if (hoveredIdx !== undefined && activeNeighbors?.has(node.id)) {
        target.lerp(livePositions[hoveredIdx], 0.42);
      }

      livePositions[i].lerp(target, Math.min(1, dt * 5.2));

      const mesh = meshRefs.current[i];
      if (mesh) {
        mesh.position.copy(livePositions[i]);
        const isHovered = node.id === hoveredId;
        const isNeighbor = activeNeighbors?.has(node.id) ?? false;
        const scaleTarget = isHovered ? 1.55 : isNeighbor ? 1.22 : 1.0;
        mesh.scale.lerp(
          new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget),
          0.18,
        );
      }
    }

    // Update force-directed edge segments via BufferAttribute arrays
    const lineGeo = lineGeoRef.current;
    if (lineGeo) {
      const posAttr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
      const colAttr = lineGeo.getAttribute("color") as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const colArr = colAttr.array as Float32Array;

      for (let e = 0; e < UNSCROLL_EDGES.length; e += 1) {
        const edge = UNSCROLL_EDGES[e];
        const ia = indexById.get(edge.from);
        const ib = indexById.get(edge.to);
        if (ia === undefined || ib === undefined) continue;

        const pa = livePositions[ia];
        const pb = livePositions[ib];
        const base = e * 6;
        posArr[base] = pa.x;
        posArr[base + 1] = pa.y;
        posArr[base + 2] = pa.z;
        posArr[base + 3] = pb.x;
        posArr[base + 4] = pb.y;
        posArr[base + 5] = pb.z;

        const highlighted =
          hoveredId !== null &&
          (edge.from === hoveredId || edge.to === hoveredId);
        const col = highlighted ? mossColor : edgeColor;
        colArr[base] = col.r;
        colArr[base + 1] = col.g;
        colArr[base + 2] = col.b;
        colArr[base + 3] = col.r;
        colArr[base + 4] = col.g;
        colArr[base + 5] = col.b;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }
  });

  const hoveredNode: MovieNode | undefined =
    hoveredId !== null
      ? UNSCROLL_NODES.find((n) => n.id === hoveredId)
      : undefined;
  const activeNeighbors =
    hoveredId !== null ? neighborMap.get(hoveredId) : undefined;

  return (
    <group>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 4]} intensity={0.7} />

      <lineSegments geometry={initialEdgeGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={hoveredId !== null ? 0.78 : 0.5}
        />
      </lineSegments>

      {UNSCROLL_NODES.map((node, idx) => {
        const isHovered = node.id === hoveredId;
        const isNeighbor = activeNeighbors?.has(node.id) ?? false;
        const color = isHovered
          ? signalColor
          : isNeighbor
            ? mossColor
            : idleColor;

        return (
          <mesh
            key={node.id}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            position={node.anchor}
            onPointerOver={(event) => {
              event.stopPropagation();
              setHoveredId(node.id);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredId((prev) => (prev === node.id ? null : prev));
              document.body.style.cursor = "";
            }}
          >
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.38}
              roughness={0.55}
              metalness={0.05}
              transparent
              opacity={hoveredId !== null && !isHovered && !isNeighbor ? 0.45 : 1}
            />
            {isHovered && hoveredNode ? (
              <Html
                distanceFactor={6}
                position={[0, 0.22, 0]}
                center
                style={{ pointerEvents: "none" }}
              >
                <div
                  className="border px-2.5 py-1.5 text-xs whitespace-nowrap shadow-sm"
                  style={{
                    backgroundColor: colors.paper,
                    borderColor: colors.ink,
                    color: colors.ink,
                  }}
                >
                  <p className="font-medium leading-tight">
                    {hoveredNode.title}
                  </p>
                  <p
                    className="mt-0.5 text-[0.65rem]"
                    style={{ color: colors.moss }}
                  >
                    {hoveredNode.clusterLabel} · {hoveredNode.sourceProfile}
                  </p>
                </div>
              </Html>
            ) : null}
          </mesh>
        );
      })}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        autoRotate={!hoveredId}
        autoRotateSpeed={0.45}
      />
    </group>
  );
}

export default function MovieCloudScene({
  colors,
  paused,
}: {
  colors: CloudColors;
  paused: boolean;
}) {
  return (
    <Canvas
      aria-label="Interactive 3D cluster of 28 films from Unscroll grouped by taste."
      dpr={[1, 1.75]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0.4, 5.1], fov: 42 }}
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
      <MovieForceGraph colors={colors} />
    </Canvas>
  );
}
