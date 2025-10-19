// Bee.jsx : 벌 하나의 컴포넌트

import { useGLTF, useAnimations, Clone } from '@react-three/drei'
import { useEffect, useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Bee({ startPosition, scale = 0.1 }) {
    const { scene, animations } = useGLTF('/bee_minecraft.glb')

    const ref = useRef();
    const { actions } = useAnimations(animations, ref);

    useEffect(() => {
        const action = actions['Animation']
        if (action) {
            action.play()
            action.time = Math.random() * action.getClip().duration
        }
    }, [actions])

    const randomData = useMemo(() => ({
        direction: new THREE.Vector3(
            (Math.random() - 0.5),
            (Math.random() - 0.5) * 0.2,
            (Math.random() - 0.5)
        ).normalize(),
        speed: Math.random() * 0.5 + 0.3,
    }), [])

    const boundaries = 10;

    // 매 프레임마다 벌을 움직이기 (useFrame 훅)
    useFrame((state, delta) => {
        if (ref.current) {
            // 정해진 방향과 속도로 벌을 이동
            ref.current.position.add(randomData.direction.clone().multiplyScalar(randomData.speed * delta))

            // 벌이 자기가 가는 방향을 바라보게 하기
            ref.current.lookAt(ref.current.position.clone().add(randomData.direction))

            // 경계선에 부딪히면 방향 바꾸기 (간단한 바운스)
            if (ref.current.position.x > boundaries || ref.current.position.x < -boundaries) {
                randomData.direction.x *= -1
            }
            if (ref.current.position.y > 3 || ref.current.position.y < 0.5) { // y축은 0.5 ~ 3 사이로
                randomData.direction.y *= -1
            }
            if (ref.current.position.z > boundaries || ref.current.position.z < -boundaries) {
                randomData.direction.z *= -1
            }
        }
    })

    return (
        <Clone 
            object={scene}
            ref={ref}
            position={startPosition}
            scale={scale}
        />
    )
}