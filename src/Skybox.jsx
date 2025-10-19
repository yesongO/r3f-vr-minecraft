// Skybox.jsx : 하늘 컴포넌트

import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

useGLTF.preload('/skybox_minecraft_daylight.glb')

export function Skybox() {
    const { scene } = useGLTF('/skybox_minecraft_daylight.glb');

    return <primitive object={scene} scale={50} position={[0, 0, 0]} />
}

