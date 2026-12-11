import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SpatialSceneProps {
    theme: 'dark' | 'light';
    scrollProgressRef: React.RefObject<number>;
}

// ─── Scroll-Animated Topographic Wave Surface ─────────────────────────────────
const KineticWaveField: React.FC<{
    theme: 'dark' | 'light';
    scrollProgressRef: React.RefObject<number>;
}> = ({ theme, scrollProgressRef }) => {
    const surfaceGeoRef = useRef<THREE.PlaneGeometry>(null);
    const wireGeoRef = useRef<THREE.PlaneGeometry>(null);
    const groupRef = useRef<THREE.Group>(null);
    const smoothedScroll = useRef(0);
    const prevScroll = useRef(0);
    const smoothedVelocity = useRef(0);

    const segX = 84;
    const segY = 44;

    const baseCoords = useMemo(() => {
        const temp = new THREE.PlaneGeometry(24, 14, segX, segY);
        const pos = temp.attributes.position;
        const arr = new Float32Array(pos.count * 2);
        for (let i = 0; i < pos.count; i++) {
            arr[i * 2] = pos.getX(i);
            arr[i * 2 + 1] = pos.getY(i);
        }
        temp.dispose();
        return arr;
    }, []);

    useFrame(({ clock, pointer }, delta) => {
        const t = clock.getElapsedTime();
        const rawScroll = scrollProgressRef.current ?? 0;
        const instantVel = Math.abs(rawScroll - prevScroll.current) / Math.max(delta, 0.008);
        prevScroll.current = rawScroll;

        smoothedScroll.current = THREE.MathUtils.damp(
            smoothedScroll.current,
            rawScroll,
            4.5,
            delta
        );
        smoothedVelocity.current = THREE.MathUtils.damp(
            smoothedVelocity.current,
            Math.min(1.5, instantVel * 0.4),
            5,
            delta
        );

        const s = smoothedScroll.current;
        const v = smoothedVelocity.current;
        const phase = t * 0.35 + s * Math.PI * 3.4;
        const amp = 0.55 + Math.sin(s * Math.PI) * 0.25 + v * 0.35;

        const updateGeometry = (geo: THREE.PlaneGeometry | null, zOffset: number) => {
            if (!geo) return;
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = baseCoords[i * 2];
                const y = baseCoords[i * 2 + 1];
                const wave1 = Math.sin(x * 0.42 + phase) * Math.cos(y * 0.48 - phase * 0.6);
                const wave2 = Math.sin((x + y) * 0.28 - phase * 0.8) * 0.55;
                const crest = (wave1 + wave2) * amp;
                pos.setZ(i, crest + zOffset);
            }
            pos.needsUpdate = true;
            if (zOffset === 0) {
                geo.computeVertexNormals();
            }
        };

        updateGeometry(surfaceGeoRef.current, 0);
        updateGeometry(wireGeoRef.current, 0.015);

        if (groupRef.current) {
            groupRef.current.rotation.x = THREE.MathUtils.damp(
                groupRef.current.rotation.x,
                -1.08 + s * 0.32 + pointer.y * 0.05,
                4,
                delta
            );
            groupRef.current.rotation.z = THREE.MathUtils.damp(
                groupRef.current.rotation.z,
                -0.18 + Math.sin(s * Math.PI * 1.5) * 0.24 - pointer.x * 0.06,
                4,
                delta
            );
            groupRef.current.position.y = THREE.MathUtils.damp(
                groupRef.current.position.y,
                -1.55 + Math.sin(s * Math.PI) * 0.45,
                4,
                delta
            );
        }
    });

    return (
        <group ref={groupRef} position={[0, -1.55, -2.2]} rotation={[-1.08, 0, -0.18]}>
            {/* Sculpted Surface */}
            <mesh>
                <planeGeometry ref={surfaceGeoRef} args={[24, 14, segX, segY]} />
                <meshStandardMaterial
                    color={theme === 'dark' ? '#0e1118' : '#e8e3d9'}
                    roughness={theme === 'dark' ? 0.35 : 0.65}
                    metalness={theme === 'dark' ? 0.72 : 0.25}
                    transparent
                    opacity={theme === 'dark' ? 0.88 : 0.72}
                />
            </mesh>

            {/* Fine Topographic Contour Grid */}
            <mesh>
                <planeGeometry ref={wireGeoRef} args={[24, 14, segX, segY]} />
                <meshBasicMaterial
                    color={theme === 'dark' ? '#f59e0b' : '#b45309'}
                    wireframe
                    transparent
                    opacity={theme === 'dark' ? 0.14 : 0.12}
                />
            </mesh>
        </group>
    );
};

// ─── Minimalist Scroll-Parallax Frosted Planes ────────────────────────────────
const ParallaxDepthPlanes: React.FC<{
    theme: 'dark' | 'light';
    scrollProgressRef: React.RefObject<number>;
}> = ({ theme, scrollProgressRef }) => {
    const planesRef = useRef<(THREE.Mesh | null)[]>([]);

    const specs = useMemo(
        () => [
            { x: -4.2, y: 1.4, z: -4.5, w: 1.9, h: 3.4, speedY: 2.2, speedRot: 0.35 },
            { x: 4.5, y: -0.6, z: -3.8, w: 2.2, h: 4.0, speedY: -2.6, speedRot: -0.28 },
            { x: -2.4, y: -2.2, z: -6.2, w: 2.8, h: 2.2, speedY: 3.1, speedRot: 0.22 },
            { x: 2.9, y: 2.3, z: -5.5, w: 1.7, h: 3.1, speedY: -1.9, speedRot: -0.4 },
        ],
        []
    );

    useFrame((_, delta) => {
        const s = scrollProgressRef.current ?? 0;
        specs.forEach((spec, idx) => {
            const mesh = planesRef.current[idx];
            if (!mesh) return;
            const targetY = spec.y + (s - 0.5) * spec.speedY;
            const targetRotY = (s - 0.5) * spec.speedRot;
            mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 4, delta);
            mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, targetRotY, 4, delta);
        });
    });

    return (
        <group>
            {specs.map((spec, idx) => (
                <mesh
                    key={idx}
                    ref={(el) => {
                        planesRef.current[idx] = el;
                    }}
                    position={[spec.x, spec.y, spec.z]}
                >
                    <planeGeometry args={[spec.w, spec.h]} />
                    <meshStandardMaterial
                        color={theme === 'dark' ? '#171c26' : '#f3efe6'}
                        roughness={0.25}
                        metalness={0.45}
                        transparent
                        opacity={theme === 'dark' ? 0.24 : 0.35}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            ))}
        </group>
    );
};

// ─── Scroll-Driven Camera Path ────────────────────────────────────────────────
const CameraRig: React.FC<{
    scrollProgressRef: React.RefObject<number>;
}> = ({ scrollProgressRef }) => {
    useFrame((state, delta) => {
        const s = scrollProgressRef.current ?? 0;
        const targetX = Math.sin(s * Math.PI * 2) * 0.65 + state.pointer.x * 0.22;
        const targetY = 0.25 - s * 0.45 + state.pointer.y * 0.14;
        const targetZ = 6.6 - Math.sin(s * Math.PI) * 0.8;

        state.camera.position.x = THREE.MathUtils.damp(
            state.camera.position.x,
            targetX,
            4,
            delta
        );
        state.camera.position.y = THREE.MathUtils.damp(
            state.camera.position.y,
            targetY,
            4,
            delta
        );
        state.camera.position.z = THREE.MathUtils.damp(
            state.camera.position.z,
            targetZ,
            4,
            delta
        );
        state.camera.lookAt(0, -0.35, -2.0);
    });

    return null;
};

const SpatialScene: React.FC<SpatialSceneProps> = ({ theme, scrollProgressRef }) => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none select-none">
            <Canvas
                camera={{ position: [0, 0.25, 6.6], fov: 48 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
                <ambientLight intensity={theme === 'dark' ? 0.45 : 0.85} />
                <directionalLight
                    position={[6, 8, 5]}
                    intensity={theme === 'dark' ? 1.5 : 1.1}
                    color={theme === 'dark' ? '#fbbf24' : '#ffffff'}
                />
                <pointLight
                    position={[-6, 3, 2]}
                    intensity={theme === 'dark' ? 1.4 : 0.7}
                    color={theme === 'dark' ? '#06b6d4' : '#0284c7'}
                />
                <pointLight
                    position={[5, -2, 3]}
                    intensity={theme === 'dark' ? 1.0 : 0.5}
                    color={theme === 'dark' ? '#f59e0b' : '#d97706'}
                />

                <CameraRig scrollProgressRef={scrollProgressRef} />
                <ParallaxDepthPlanes theme={theme} scrollProgressRef={scrollProgressRef} />
                <KineticWaveField theme={theme} scrollProgressRef={scrollProgressRef} />
            </Canvas>
        </div>
    );
};

export default SpatialScene;
