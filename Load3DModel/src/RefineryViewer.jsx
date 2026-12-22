import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  useGLTF,
  Environment,
  Grid,
  Bounds
} from '@react-three/drei';


function RefineryModel() {
  const { scene } = useGLTF('./public/models/industrial_refinery_threejs.glb');
  return <primitive 
  object={scene}
  rotation={[-Math.PI/2, 0, 0]}
  scale={[2, 2, 2]} />
}

export default function RefineryViewer() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Canvas
        camera={{
          position: [100, 100, 150],
          fov: 45,
          near: 0.1,
          far: 10000
        }}
        shadows
      >
        <color attach="background" args={['#18212d']} />

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[100, 200, 100]}
          intensity={2}
          castShadow
        />

        <Grid
          infiniteGrid
          cellSize={5}
          sectionSize={25}
          fadeDistance={300}
        />

        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <RefineryModel />
          </Bounds>
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          makeDefault
          enableDamping
          zoomSpeed={2}
          orbitSpeed={2}
        />
      </Canvas>
    </div>
  );
}
