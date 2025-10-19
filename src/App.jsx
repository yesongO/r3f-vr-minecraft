import { Canvas } from '@react-three/fiber'
import { VRButton, XR, Controllers } from '@react-three/xr'
import { Suspense } from 'react'
import { Skybox } from './Skybox'
import { Ground } from './Ground'
import { Trees } from './Trees'
import { Bees } from './Bees'
import { Cat } from './Cat'

export default function App() {
  return (
    <>
      <VRButton
        sessionInit={{
          requiredFeatures: ['local-floor'],
        }}
      />

      <Suspense fallback={null}>
        <Canvas
          camera={{
            near: 0.1,
            far: 2000,
          }}
        >
          <XR>
            <Controllers />
            {/* 구현 부분 */}
            <ambientLight intensity={0.9} />
            <Skybox />
            <Ground />
            <Trees count={100} boundaries={10} />
            <Bees />
            <Cat />
          </XR>
        </Canvas>
      </Suspense>
    </>
  )
}
