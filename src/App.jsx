import { Canvas } from '@react-three/fiber'
import { VRButton, XR, Controllers } from '@react-three/xr'

export default function App() {
  return (
    <>
      <VRButton
        sessionInit={{
          requiredFeatures: ['local-floor'],
        }}
      />

      <Canvas>
        <XR>
          <Controllers />
          {/* 구현 부분 */}
          <ambientLight intensity={0.9} />
        </XR>
      </Canvas>
    </>
  )
}
