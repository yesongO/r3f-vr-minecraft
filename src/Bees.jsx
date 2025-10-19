// Bees.jsx : 랜덤 벌들 컴포넌트

import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'

// Bee 컴포넌트 import
import { Bee } from './Bee'

// 2. 모델 파일을 미리 로드 (성능 최적화)
useGLTF.preload('/bee.glb')

export function Bees({ count = 100, boundaries = 10 }) {

    // 벌 {count}마리의 "시작 위치"를 랜덤으로 계산
    const beePositions = useMemo(() => {
    const positions = []
    for (let i = 0; i < count; i++) {
        positions.push([
            (Math.random() - 0.5) * boundaries, // x
            Math.random() * 2 + 1,              // y (1~3미터 높이)
            (Math.random() - 0.5) * boundaries  // z
        ])
    }
    return positions
    }, [count, boundaries])

    // 계산된 위치에 <Bee> 컴포넌트를 하나씩 렌더링
    return (
        <group>
        {beePositions.map((pos, i) => (
            <Bee key={i} startPosition={pos} scale={0.05} />
        ))}
        </group>
    )
}