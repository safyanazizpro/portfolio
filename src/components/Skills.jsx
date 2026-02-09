import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Text, Environment, OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

// ---------------- ADD NEW SKILLS BELOW THIS LINE ----------------
const skills = [
    { name: 'Frontend', color: '#38bdf8' },
    { name: 'UI/UX', color: '#f472b6' },
    { name: 'Webflow', color: '#4353ff' },
    { name: 'Firebase', color: '#ffca28' },
    { name: 'Data Sci', color: '#4caf50' },
    { name: 'Python', color: '#3776ab' },
    { name: 'React', color: '#61dafb' },
    { name: 'Next.js', color: '#ffffff' },
    { name: 'Tailwind', color: '#38bdf8' },
    { name: 'Three.js', color: '#ff00ff' }, // Neon pink for standout
    { name: 'TypeScript', color: '#3178c6' },
    { name: 'Framer', color: '#0055ff' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Figma', color: '#f24e1e' },
    { name: 'GSAP', color: '#88ce02' },
    { name: 'Vite', color: '#646cff' },
    { name: 'WebGL', color: '#e63946' },
    { name: 'Blender', color: '#ea7d27' },
    { name: 'Git', color: '#f05032' },
    { name: 'Web3', color: '#f7931a' },
];

function SkillBall({ name, color, position }) {
    return (
        <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5} floatingRange={[-0.5, 0.5]}>
            <group position={position}>
                <Sphere args={[0.9, 32, 32]}>
                    <MeshDistortMaterial
                        color={color}
                        speed={2}
                        distort={0.3}
                        roughness={0.5}
                        metalness={0.2}
                    />
                </Sphere>
                <Text
                    position={[0, 0, 1.1]}
                    fontSize={0.25}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="black"
                >
                    {name}
                </Text>
            </group>
        </Float>
    );
}

export default function Skills() {
    // Distribute points on a sphere manually for better spread or random box
    const items = useMemo(() => {
        return skills.map((skill, i) => {
            const phi = Math.acos(-1 + (2 * i) / skills.length);
            const theta = Math.sqrt(skills.length * Math.PI) * phi;
            const r = 5; // Radius of cloud

            return {
                ...skill,
                position: [
                    r * Math.cos(theta) * Math.sin(phi),
                    r * Math.sin(theta) * Math.sin(phi),
                    r * Math.cos(phi)
                ]
            };
        });
    }, []);

    return (
        <section id="skills" className="h-screen relative flex items-center justify-center bg-transparent overflow-hidden">

            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 text-center">
                <h2 className="text-3xl md:text-6xl font-black text-white tracking-widest uppercase opacity-60 md:opacity-20 hover:opacity-100 transition-opacity duration-500">
                    Capabilities
                </h2>
            </div>

            <div className="w-full h-full cursor-grab active:cursor-grabbing z-20">
                <Canvas camera={{ position: [0, 0, 12], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Environment preset="city" />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} enablePan={false} />
                    {items.map((item, i) => (
                        <SkillBall key={i} {...item} />
                    ))}
                </Canvas>
            </div>
        </section>
    );
}
