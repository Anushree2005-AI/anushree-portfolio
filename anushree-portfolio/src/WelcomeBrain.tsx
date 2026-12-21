import {
  Component,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type WelcomeBrainProps = {
  reducedMotion: boolean;
  pulseSignal?: number;
  onPulse?: () => void;
};

type TimeUniform = {
  value: number;
};

const BRAIN_LOBES = [
  { x: -0.31, y: 0.1, z: 0, rx: 0.62, ry: 0.55, rz: 0.8 },
  { x: 0.31, y: 0.1, z: 0, rx: 0.62, ry: 0.55, rz: 0.8 },
  { x: -0.28, y: 0.02, z: 0.42, rx: 0.5, ry: 0.46, rz: 0.4 },
  { x: 0.28, y: 0.02, z: 0.42, rx: 0.5, ry: 0.46, rz: 0.4 },
  { x: -0.52, y: -0.26, z: 0.14, rx: 0.36, ry: 0.27, rz: 0.5 },
  { x: 0.52, y: -0.26, z: 0.14, rx: 0.36, ry: 0.27, rz: 0.5 },
  { x: 0, y: -0.33, z: -0.52, rx: 0.48, ry: 0.27, rz: 0.36 },
  { x: 0, y: 0.02, z: -0.55, rx: 0.56, ry: 0.45, rz: 0.32 },
  { x: 0, y: -0.52, z: -0.28, rx: 0.15, ry: 0.3, rz: 0.16 },
];

const CABLE_PATHS: [number, number, number][][] = [
  [
    [0, -0.62, -0.24],
    [0.02, -0.8, -0.15],
    [0.08, -0.98, -0.04],
    [0.14, -1.14, 0.06],
    [0.08, -1.32, 0.15],
  ],
  [
    [-0.04, -0.64, -0.28],
    [-0.1, -0.82, -0.19],
    [-0.16, -0.98, -0.08],
    [-0.24, -1.08, 0.02],
  ],
  [
    [0.08, -0.66, -0.22],
    [0.16, -0.82, -0.13],
    [0.26, -0.94, -0.01],
  ],
];

function brainField(x: number, y: number, z: number) {
  let distance = 4;

  for (const lobe of BRAIN_LOBES) {
    const nx = (x - lobe.x) / lobe.rx;
    const ny = (y - lobe.y) / lobe.ry;
    const nz = (z - lobe.z) / lobe.rz;
    const normalized = Math.sqrt(nx * nx + ny * ny + nz * nz);

    if (normalized < distance) {
      distance = normalized;
    }
  }

  if (distance < 1 && Math.abs(x) < 0.05 && y > 0.08 && z > -0.3) {
    return 1.12;
  }

  return distance;
}

function projectToShell(point: THREE.Vector3, target: number) {
  const epsilon = 0.014;
  const distance = brainField(point.x, point.y, point.z);
  const gx =
    brainField(point.x + epsilon, point.y, point.z) -
    brainField(point.x - epsilon, point.y, point.z);
  const gy =
    brainField(point.x, point.y + epsilon, point.z) -
    brainField(point.x, point.y - epsilon, point.z);
  const gz =
    brainField(point.x, point.y, point.z + epsilon) -
    brainField(point.x, point.y, point.z - epsilon);
  const length = Math.sqrt(gx * gx + gy * gy + gz * gz);

  if (length < 1e-6) return;

  const correction = (target - distance) * 0.55;
  point.x += (gx / length) * correction;
  point.y += (gy / length) * correction;
  point.z += (gz / length) * correction;
}

function findBoundary(
  x: number,
  centerY: number,
  centerZ: number,
  directionY: number,
  directionZ: number,
) {
  let boundary = 0.05;

  for (let radius = 0.05; radius <= 1.35; radius += 0.018) {
    const y = centerY + directionY * radius;
    const z = centerZ + directionZ * radius;

    if (brainField(x, y, z) <= 1) {
      boundary = radius;
    }
  }

  return boundary;
}

class BrainBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function seededRandom(seed: number) {
  let value = seed;

  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function buildTangle(seed: number, count: number, surfaceRatio: number) {
  const random = seededRandom(seed);
  const geometries: THREE.BufferGeometry[] = [];
  const point = new THREE.Vector3();
  const direction = new THREE.Vector3();

  for (let index = 0; index < count; index += 1) {
    const surfaceBias = random() < surfaceRatio;
    let attempts = 0;

    do {
      point.set(
        random() * 2.2 - 1.1,
        random() * 1.9 - 0.95,
        random() * 2.2 - 1.1,
      );
      attempts += 1;
    } while (
      brainField(point.x, point.y, point.z) > 0.92 &&
      attempts < 80
    );

    if (attempts >= 80) continue;

    if (surfaceBias) {
      projectToShell(point, 0.94);
    }

    direction
      .set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1)
      .normalize();

    const points = [point.clone()];
    const segments = 24 + Math.floor(random() * 22);

    for (let step = 0; step < segments; step += 1) {
      direction.x += (random() * 2 - 1) * 0.62;
      direction.y += (random() * 2 - 1) * 0.62;
      direction.z += (random() * 2 - 1) * 0.62;
      direction.normalize();
      point.addScaledVector(direction, 0.055);

      if (surfaceBias) {
        const ridge =
          0.5 +
          0.5 *
            Math.sin(point.y * 9 + point.x * 5) *
            Math.sin(point.z * 8 - point.y * 3);
        projectToShell(point, 0.9 + ridge * 0.06);
      } else if (brainField(point.x, point.y, point.z) > 1) {
        projectToShell(point, 0.97);
      }

      points.push(point.clone());
    }

    const curve = new THREE.CatmullRomCurve3(points);
    geometries.push(
      new THREE.TubeGeometry(
        curve,
        Math.min(64, points.length * 2),
        0.008 + random() * 0.007,
        3,
        false,
      ),
    );
  }

  const merged = mergeGeometries(geometries, false);
  geometries.forEach((geometry) => geometry.dispose());

  if (!merged) {
    throw new Error("Unable to build welcome brain geometry.");
  }

  return merged;
}

function buildLoops(seed: number, count: number) {
  const random = seededRandom(seed);
  const geometries: THREE.BufferGeometry[] = [];
  const perSide = Math.ceil(count / 2);
  const segments = 76;

  for (let sideIndex = 0; sideIndex < 2; sideIndex += 1) {
    const side = sideIndex === 0 ? -1 : 1;
    const loops =
      sideIndex === 0 ? perSide : Math.max(1, count - perSide);

    for (let index = 0; index < loops; index += 1) {
      const progress = (index + 0.5) / loops;
      const x = side * (0.09 + progress * 0.6);
      const wobble = 0.028 + random() * 0.022;
      const phase = random() * Math.PI * 2;
      const points: THREE.Vector3[] = [];

      for (let step = 0; step <= segments; step += 1) {
        const angle = (step / segments) * Math.PI * 2;
        const directionY = Math.cos(angle);
        const directionZ = Math.sin(angle);
        const boundary = findBoundary(
          x,
          0.09,
          -0.02,
          directionY,
          directionZ,
        );
        const fold =
          1 +
          wobble * Math.sin(angle * 5 + phase) +
          wobble * 0.55 * Math.sin(angle * 11 - x * 7);
        const radius = boundary * fold;

        points.push(
          new THREE.Vector3(
            x + 0.018 * Math.sin(angle * 3 + phase),
            0.09 + directionY * radius,
            -0.02 + directionZ * radius,
          ),
        );
      }

      const curve = new THREE.CatmullRomCurve3(points, true);
      geometries.push(
        new THREE.TubeGeometry(
          curve,
          132,
          0.0062 + random() * 0.0024,
          3,
          true,
        ),
      );
    }
  }

  const merged = mergeGeometries(geometries, false);
  geometries.forEach((geometry) => geometry.dispose());

  if (!merged) {
    throw new Error("Unable to build welcome brain loops.");
  }

  return merged;
}

function buildCables() {
  const geometries = CABLE_PATHS.map((path) => {
    const points = path.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 48, 0.016, 4, false);
  });

  const merged = mergeGeometries(geometries, false);
  geometries.forEach((geometry) => geometry.dispose());

  if (!merged) {
    throw new Error("Unable to build welcome brain cables.");
  }

  return merged;
}

type OrbitRing = {
  radius: number;
  tube: number;
  tilt: [number, number, number];
  color: string;
  opacity: number;
  speed: number;
  beads: number;
};

const TAU = Math.PI * 2;
const SCENE_COLORS = ["#c0392b", "#3f7d5a", "#c99a5b", "#4d7d82"];

const ORBIT_RINGS: OrbitRing[] = [
  {
    radius: 1.46,
    tube: 0.0042,
    tilt: [1.16, 0.2, 0.34],
    color: "#3f7d5a",
    opacity: 0.46,
    speed: 0.17,
    beads: 2,
  },
  {
    radius: 1.69,
    tube: 0.0038,
    tilt: [0.62, 0.88, -0.24],
    color: "#c0392b",
    opacity: 0.42,
    speed: -0.13,
    beads: 2,
  },
  {
    radius: 1.9,
    tube: 0.0032,
    tilt: [1.36, -0.32, 0.12],
    color: "#c99a5b",
    opacity: 0.32,
    speed: 0.09,
    beads: 1,
  },
];

const BEAD_OFFSETS = ORBIT_RINGS.map((_, ringIndex) =>
  ORBIT_RINGS.slice(0, ringIndex).reduce(
    (total, ring) => total + ring.beads,
    0,
  ),
);

function buildConstellation() {
  const random = seededRandom(20260214);
  const nodes: { position: THREE.Vector3; color: THREE.Color }[] = [];
  let attempts = 0;

  while (nodes.length < 64 && attempts < 6000) {
    attempts += 1;
    const theta = random() * TAU;
    const u = random() * 2 - 1;
    const planar = Math.sqrt(Math.max(0, 1 - u * u));
    const radius = 1.42 + random() * 0.82;
    const position = new THREE.Vector3(
      Math.cos(theta) * planar * radius * 1.2,
      u * radius * 0.8,
      Math.sin(theta) * planar * radius * 1.05,
    );

    if (brainField(position.x, position.y, position.z) < 1.16) continue;

    nodes.push({
      position,
      color: new THREE.Color(SCENE_COLORS[nodes.length % SCENE_COLORS.length]),
    });
  }

  const nodePositions = new Float32Array(nodes.length * 3);
  const nodeColors = new Float32Array(nodes.length * 3);

  nodes.forEach((node, index) => {
    node.position.toArray(nodePositions, index * 3);
    node.color.toArray(nodeColors, index * 3);
  });

  const used = new Set<string>();
  const linePositions: number[] = [];
  const lineColors: number[] = [];

  nodes.forEach((node, index) => {
    const nearest = nodes
      .map((other, otherIndex) => ({
        otherIndex,
        distance: node.position.distanceTo(other.position),
      }))
      .filter(({ otherIndex }) => otherIndex !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);

    nearest.forEach(({ otherIndex, distance }) => {
      if (distance > 1.25) return;

      const key =
        index < otherIndex
          ? `${index}-${otherIndex}`
          : `${otherIndex}-${index}`;

      if (used.has(key)) return;
      used.add(key);

      const other = nodes[otherIndex];
      const fade = 0.5;

      linePositions.push(
        ...node.position.toArray(),
        ...other.position.toArray(),
      );
      lineColors.push(
        node.color.r * fade,
        node.color.g * fade,
        node.color.b * fade,
        other.color.r * fade,
        other.color.g * fade,
        other.color.b * fade,
      );
    });
  });

  return {
    nodePositions,
    nodeColors,
    linePositions: new Float32Array(linePositions),
    lineColors: new Float32Array(lineColors),
  };
}

function buildSurfaceNodes(count: number) {
  const random = seededRandom(5501);
  const positions: THREE.Vector3[] = [];
  let attempts = 0;

  while (positions.length < count && attempts < 4000) {
    attempts += 1;
    const point = new THREE.Vector3(
      random() * 2.2 - 1.1,
      random() * 1.9 - 0.95,
      random() * 2.2 - 1.1,
    );

    if (brainField(point.x, point.y, point.z) > 0.98) continue;
    projectToShell(point, 1.04);
    positions.push(point);
  }

  return positions;
}

function createDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");

  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.95)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function applyWireMotion(
  material: THREE.MeshStandardMaterial,
  timeUniform: TimeUniform,
) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      [
        "#include <begin_vertex>",
        "float wireWave = sin(position.x * 7.0 + uTime * 1.15) * cos(position.y * 6.0 + uTime * 0.85) * sin(position.z * 5.0 + uTime * 0.7);",
        "transformed += normal * wireWave * 0.013;",
      ].join("\n"),
    );
  };
  material.customProgramCacheKey = () => "welcome-wire";
}

function BrainRig({
  reducedMotion,
  pulseSignal = 0,
  onPulse,
}: WelcomeBrainProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    x: 0,
    y: 0,
    rotX: -0.02,
    rotY: 1.05,
  });
  const timeUniformRef = useRef<TimeUniform>({ value: 0 });
  const darkMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const redMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const greenMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const goldMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const surfaceMeshRef = useRef<THREE.InstancedMesh>(null);
  const surfaceMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const constellationRef = useRef<THREE.Group>(null);
  const constellationLineMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const constellationPointMaterialRef = useRef<THREE.PointsMaterial>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const ringMaterialRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([]);
  const beadRefs = useRef<Array<THREE.Mesh | null>>([]);
  const shockRef = useRef<THREE.Mesh>(null);
  const shockMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const hoverTargetRef = useRef(0);
  const hoverRef = useRef(0);
  const { gl, invalidate } = useThree();

  const darkGeometry = useMemo(() => {
    const tangle = buildTangle(7311, 78, 0.68);
    const loops = buildLoops(4207, 26);
    const cables = buildCables();
    const merged = mergeGeometries([tangle, loops, cables], false);
    tangle.dispose();
    loops.dispose();
    cables.dispose();

    if (!merged) {
      throw new Error("Unable to merge welcome brain geometry.");
    }

    return merged;
  }, []);

  const redGeometry = useMemo(() => {
    const tangle = buildTangle(9917, 24, 0.72);
    const loops = buildLoops(8842, 6);
    const merged = mergeGeometries([tangle, loops], false);
    tangle.dispose();
    loops.dispose();

    if (!merged) {
      throw new Error("Unable to merge red brain geometry.");
    }

    return merged;
  }, []);

  const greenGeometry = useMemo(() => buildTangle(17291, 11, 0.8), []);
  const goldGeometry = useMemo(() => buildTangle(91827, 8, 0.82), []);
  const surfaceNodes = useMemo(() => buildSurfaceNodes(26), []);
  const constellation = useMemo(() => buildConstellation(), []);
  const constellationPointGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(constellation.nodePositions, 3),
    );
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(constellation.nodeColors, 3),
    );
    return geometry;
  }, [constellation]);
  const constellationLineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(constellation.linePositions, 3),
    );
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(constellation.lineColors, 3),
    );
    return geometry;
  }, [constellation]);
  const dotTexture = useMemo(() => createDotTexture(), []);

  useEffect(() => {
    const timeUniform = timeUniformRef.current;
    const dark = darkMaterialRef.current;
    const red = redMaterialRef.current;
    const green = greenMaterialRef.current;
    const gold = goldMaterialRef.current;

    if (dark) {
      applyWireMotion(dark, timeUniform);
      dark.needsUpdate = true;
    }

    if (red) {
      applyWireMotion(red, timeUniform);
      red.needsUpdate = true;
    }

    if (green) {
      applyWireMotion(green, timeUniform);
      green.needsUpdate = true;
    }

    if (gold) {
      applyWireMotion(gold, timeUniform);
      gold.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    const mesh = surfaceMeshRef.current;
    if (!mesh) return;

    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const color = new THREE.Color();

    surfaceNodes.forEach((node, index) => {
      const size = 0.7 + (index % 5) * 0.14;
      scale.setScalar(size);
      matrix.compose(node, quaternion, scale);
      mesh.setMatrixAt(index, matrix);
      mesh.setColorAt(
        index,
        color.set(SCENE_COLORS[index % SCENE_COLORS.length]),
      );
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
    invalidate();
  }, [invalidate, surfaceNodes]);

  useEffect(
    () => () => {
      darkGeometry.dispose();
      redGeometry.dispose();
      greenGeometry.dispose();
      goldGeometry.dispose();
      constellationPointGeometry.dispose();
      constellationLineGeometry.dispose();
      dotTexture.dispose();
    },
    [
      constellationLineGeometry,
      constellationPointGeometry,
      darkGeometry,
      dotTexture,
      goldGeometry,
      greenGeometry,
      redGeometry,
    ],
  );

  useEffect(() => {
    if (pulseSignal > 0) {
      pulseRef.current = 1;
    }
  }, [pulseSignal]);

  useEffect(() => {
    if (reducedMotion) return;

    const element = gl.domElement;

    const handlePointerEnter = () => {
      element.style.cursor = "grab";
      hoverTargetRef.current = 1;
    };

    const handlePointerLeave = () => {
      if (!dragRef.current.active) {
        element.style.cursor = "grab";
      }
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      hoverTargetRef.current = 0;
    };

    const handlePointerDown = (event: PointerEvent) => {
      dragRef.current.active = true;
      dragRef.current.moved = false;
      dragRef.current.x = event.clientX;
      dragRef.current.y = event.clientY;
      element.style.cursor = "grabbing";
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      pointerRef.current.x =
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointerRef.current.y =
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

      const drag = dragRef.current;
      if (!drag.active) return;

      const deltaX = event.clientX - drag.x;
      const deltaY = event.clientY - drag.y;

      if (Math.abs(deltaX) + Math.abs(deltaY) > 3) {
        drag.moved = true;
      }

      drag.rotY += deltaX * 0.006;
      drag.rotX = THREE.MathUtils.clamp(
        drag.rotX + deltaY * 0.0045,
        -0.7,
        0.7,
      );
      drag.x = event.clientX;
      drag.y = event.clientY;
    };

    const handlePointerUp = () => {
      const drag = dragRef.current;
      drag.active = false;
      element.style.cursor = "grab";

      if (!drag.moved) {
        pulseRef.current = 1;
        onPulse?.();
      }
    };

    element.addEventListener("pointerenter", handlePointerEnter);
    element.addEventListener("pointerleave", handlePointerLeave);
    element.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      element.removeEventListener("pointerenter", handlePointerEnter);
      element.removeEventListener("pointerleave", handlePointerLeave);
      element.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      element.style.cursor = "";
    };
  }, [gl, onPulse, reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const elapsed = state.clock.elapsedTime;
    const frame = Math.min(delta, 0.1);
    timeUniformRef.current.value = elapsed;
    pulseRef.current *= Math.exp(-2.4 * frame);

    const pulse = pulseRef.current;
    const group = groupRef.current;

    if (group) {
      const targetY =
        1.05 +
        Math.sin(elapsed * 0.23) * 0.12 +
        pointerRef.current.x * 0.28 +
        dragRef.current.rotY;
      const targetX =
        -0.02 + pointerRef.current.y * 0.12 + dragRef.current.rotX;
      const damping = 1 - Math.exp(-4.5 * frame);

      group.rotation.y += (targetY - group.rotation.y) * damping;
      group.rotation.x += (targetX - group.rotation.x) * damping;

      const targetScale = 1 + pulse * 0.03;
      const scaleDamping = Math.min(1, frame * 8);
      group.scale.x += (targetScale - group.scale.x) * scaleDamping;
      group.scale.y = group.scale.x;
      group.scale.z = group.scale.x;
    }

    hoverRef.current +=
      (hoverTargetRef.current - hoverRef.current) * Math.min(1, frame * 4);
    const hover = hoverRef.current;

    if (darkMaterialRef.current) {
      darkMaterialRef.current.emissiveIntensity =
        0.22 + hover * 0.08 + pulse * 0.16;
    }

    if (redMaterialRef.current) {
      redMaterialRef.current.emissiveIntensity =
        0.4 + pulse * 1.2 + hover * 0.1 + Math.sin(elapsed * 1.6) * 0.05;
    }

    if (greenMaterialRef.current) {
      greenMaterialRef.current.emissiveIntensity = 0.34 + pulse * 0.6;
    }

    if (goldMaterialRef.current) {
      goldMaterialRef.current.emissiveIntensity = 0.3 + pulse * 0.5;
    }

    if (surfaceMaterialRef.current) {
      surfaceMaterialRef.current.opacity = 0.72 + pulse * 0.28;
    }

    if (constellationRef.current) {
      const constellation = constellationRef.current;
      const targetY =
        Math.sin(elapsed * 0.06) * 0.3 + pointerRef.current.x * 0.16;
      const targetX =
        Math.sin(elapsed * 0.05) * 0.1 - pointerRef.current.y * 0.08;
      const damping = Math.min(1, frame * 1.2);

      constellation.rotation.y +=
        (targetY - constellation.rotation.y) * damping;
      constellation.rotation.x +=
        (targetX - constellation.rotation.x) * damping;
      constellation.scale.setScalar(1 + pulse * 0.035 + hover * 0.012);
    }

    if (constellationLineMaterialRef.current) {
      constellationLineMaterialRef.current.opacity =
        0.2 + pulse * 0.22 + hover * 0.05;
    }

    if (constellationPointMaterialRef.current) {
      constellationPointMaterialRef.current.opacity = 0.76 + pulse * 0.22;
      constellationPointMaterialRef.current.size = 0.036 + pulse * 0.012;
    }

    if (ringsRef.current) {
      const rings = ringsRef.current;
      const targetY =
        Math.sin(elapsed * 0.035) * 0.14 + pointerRef.current.x * 0.07;
      const targetX = -0.04 + pointerRef.current.y * 0.05;
      const damping = Math.min(1, frame * 0.9);

      rings.rotation.y += (targetY - rings.rotation.y) * damping;
      rings.rotation.x += (targetX - rings.rotation.x) * damping;
    }

    ORBIT_RINGS.forEach((ring, ringIndex) => {
      const material = ringMaterialRefs.current[ringIndex];

      if (material) {
        material.opacity = Math.min(
          0.85,
          ring.opacity + pulse * 0.3 + hover * 0.08,
        );
      }

      for (let beadIndex = 0; beadIndex < ring.beads; beadIndex += 1) {
        const bead =
          beadRefs.current[BEAD_OFFSETS[ringIndex] + beadIndex];

        if (!bead) continue;

        const angle =
          elapsed * ring.speed + (beadIndex / ring.beads) * TAU;
        bead.position.set(
          Math.cos(angle) * ring.radius,
          Math.sin(angle) * ring.radius,
          0,
        );
        bead.scale.setScalar(
          1 + pulse * 1.6 + Math.sin(elapsed * 2.2 + beadIndex) * 0.14,
        );
      }
    });

    if (shockRef.current && shockMaterialRef.current) {
      shockRef.current.scale.setScalar(1 + (1 - pulse) * 0.9);
      shockRef.current.rotation.y = elapsed * 0.1;
      shockRef.current.rotation.x = elapsed * 0.05;
      shockMaterialRef.current.opacity = pulse * 0.22;
    }
  });

  return (
    <>
      <group
        ref={groupRef}
        position={[0, 0.18, 0]}
        rotation={[-0.03, 1.05, 0.02]}
      >
        <mesh geometry={darkGeometry}>
          <meshStandardMaterial
            ref={darkMaterialRef}
            color="#292521"
            emissive="#0a0806"
            emissiveIntensity={0.22}
            roughness={0.34}
            metalness={0.48}
          />
        </mesh>
        <mesh geometry={redGeometry}>
          <meshStandardMaterial
            ref={redMaterialRef}
            color="#c33d2c"
            emissive="#681008"
            emissiveIntensity={0.4}
            roughness={0.3}
            metalness={0.28}
          />
        </mesh>
        <mesh geometry={greenGeometry}>
          <meshStandardMaterial
            ref={greenMaterialRef}
            color="#356b4c"
            emissive="#10281b"
            emissiveIntensity={0.34}
            roughness={0.36}
            metalness={0.4}
          />
        </mesh>
        <mesh geometry={goldGeometry}>
          <meshStandardMaterial
            ref={goldMaterialRef}
            color="#b48548"
            emissive="#3a250e"
            emissiveIntensity={0.3}
            roughness={0.32}
            metalness={0.48}
          />
        </mesh>
        <instancedMesh
          ref={surfaceMeshRef}
          args={[undefined, undefined, surfaceNodes.length]}
        >
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial
            ref={surfaceMaterialRef}
            toneMapped={false}
            transparent
            opacity={0.8}
            depthWrite={false}
          />
        </instancedMesh>
        <mesh position={[0.08, -1.35, 0.16]} rotation={[0.4, 0.1, 0.35]}>
          <cylinderGeometry args={[0.032, 0.038, 0.1, 10]} />
          <meshStandardMaterial
            color="#1a1613"
            metalness={0.55}
            roughness={0.42}
          />
        </mesh>
      </group>

      <group ref={constellationRef}>
        <lineSegments geometry={constellationLineGeometry}>
          <lineBasicMaterial
            ref={constellationLineMaterialRef}
            vertexColors
            transparent
            opacity={0.2}
            depthWrite={false}
            toneMapped={false}
          />
        </lineSegments>
        <points geometry={constellationPointGeometry}>
          <pointsMaterial
            ref={constellationPointMaterialRef}
            map={dotTexture}
            vertexColors
            size={0.04}
            sizeAttenuation
            transparent
            opacity={0.8}
            alphaTest={0.05}
            depthWrite={false}
            toneMapped={false}
          />
        </points>
      </group>

      <group ref={ringsRef}>
        {ORBIT_RINGS.map((ring, ringIndex) => (
          <group key={`ring-${ringIndex}`} rotation={ring.tilt}>
            <mesh>
              <torusGeometry args={[ring.radius, ring.tube, 6, 220]} />
              <meshBasicMaterial
                ref={(material) => {
                  ringMaterialRefs.current[ringIndex] = material;
                }}
                color={ring.color}
                transparent
                opacity={ring.opacity}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
            {Array.from({ length: 3 }).map((_, nodeIndex) => {
              const nodeAngle = (nodeIndex / 3) * TAU + ringIndex * 0.8;

              return (
                <mesh
                  key={`node-${nodeIndex}`}
                  position={[
                    Math.cos(nodeAngle) * ring.radius,
                    Math.sin(nodeAngle) * ring.radius,
                    0,
                  ]}
                >
                  <sphereGeometry args={[0.013, 6, 6]} />
                  <meshBasicMaterial
                    color={ring.color}
                    transparent
                    opacity={0.75}
                    depthWrite={false}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
            {Array.from({ length: ring.beads }).map((_, beadIndex) => (
              <mesh
                key={`bead-${beadIndex}`}
                ref={(bead) => {
                  beadRefs.current[BEAD_OFFSETS[ringIndex] + beadIndex] = bead;
                }}
                position={[ring.radius, 0, 0]}
              >
                <sphereGeometry args={[0.03, 8, 8]} />
                <meshBasicMaterial
                  color={ring.color}
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      <mesh ref={shockRef} position={[0, 0.12, 0]}>
        <sphereGeometry args={[1, 18, 10]} />
        <meshBasicMaterial
          ref={shockMaterialRef}
          color="#c0392b"
          wireframe
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

export default function WelcomeBrain({
  reducedMotion,
  pulseSignal = 0,
  onPulse,
}: WelcomeBrainProps) {
  return (
    <div className="welcome-brain" aria-hidden="true">
      <BrainBoundary>
        <Canvas
          camera={{ position: [0, 0.05, 3.9], fov: 40 }}
          dpr={[1, 1.75]}
          frameloop={reducedMotion ? "demand" : "always"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.68} />
          <directionalLight
            position={[3, 4, 5]}
            intensity={2.1}
            color="#fff2dd"
          />
          <directionalLight
            position={[-4, 1.5, -2.2]}
            intensity={1.5}
            color="#5f9b76"
          />
          <directionalLight
            position={[0, -3, 2]}
            intensity={0.9}
            color="#c9915b"
          />
          <pointLight
            position={[2.8, 1.4, -1.4]}
            intensity={1.2}
            distance={7}
            color="#4d7d82"
          />
          <pointLight
            position={[0.4, -1.2, 2.4]}
            intensity={1.4}
            distance={6}
            color="#d6503c"
          />
          <BrainRig
            reducedMotion={reducedMotion}
            pulseSignal={pulseSignal}
            onPulse={onPulse}
          />
        </Canvas>
      </BrainBoundary>
    </div>
  );
}
