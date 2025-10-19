// Ground.jsx : 바닥 잔디밭 컴포넌트

import { useGLTF } from '@react-three/drei'
import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'

useGLTF.preload('/minecraft_grass.glb')

export function Ground({ count = 80 }) {
    const { nodes, materials } = useGLTF('/minecraft_grass.glb');

    // console.log(nodes, materials);

    const geometry = nodes.pCube3_lambert6_0.geometry
    const material = nodes.pCube3_lambert6_0.material

    const meshRef = useRef();

    const dummy = useMemo(() => new THREE.Object3D(), []);
    const matrices = useMemo(() => {
        const arr = []
        for (let x = 0; x < count; x++) {
            for (let z = 0; z < count; z++) {
                dummy.position.set(x-count / 2, -0.5, z-count / 2)
                dummy.updateMatrix()
                arr.push(dummy.matrix.clone())
            }
        }
        return arr
    }, [count, dummy]);

    useEffect(() => {
        if (!meshRef.current) return;
        matrices.forEach((matrix, i) => {
            meshRef.current.setMatrixAt(i, matrix)
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    }, [matrices]);

    return (
        <instancedMesh
            ref={meshRef}
            args={[geometry, material, count*count]}
        >
        </instancedMesh>
    )
}