// Trees.jsx : 나무 컴포넌트

import { useGLTF } from '@react-three/drei'
import { useMemo, useEffect, useRef } from 'react'
import * as THREE from 'three'

useGLTF.preload('/minecraft_tree.glb')

export function Trees({ count = 300, boundaries = 3 }) {

    const { nodes } = useGLTF('/minecraft_tree.glb');
    // console.log(nodes);

    const logGeometry = nodes.Object_2.geometry;
    const logMaterial = nodes.Object_2.material;

    const leavesGeometry = nodes.Object_3.geometry;
    const leavesMaterial = nodes.Object_3.material;

    const logRef = useRef();
    const leaveRef = useRef();
    const quaternion = useMemo(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2, 0, 0)), []);
    const dummy = useMemo(() => new THREE.Object3D(), [])
    const matrices = useMemo(() => {
        const arr = []
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 2 * boundaries;
            const z = (Math.random() - 0.5) * 2 * boundaries;

            dummy.position.set(x, -0.45, z);
            dummy.quaternion.copy(quaternion);
            dummy.updateMatrix();
            arr.push(dummy.matrix.clone());
        }
        return arr;
    }, [count, boundaries, dummy]);

    useEffect(() => {
        if (!logRef.current || !leaveRef.current) return;
        matrices.forEach((matrix, i) => {
            logRef.current.setMatrixAt(i, matrix);
            leaveRef.current.setMatrixAt(i, matrix);
        });
        logRef.current.instanceMatrix.needsUpdate = true;
        leaveRef.current.instanceMatrix.needsUpdate = true;
    }, [matrices]);

    return (
        <group position={[0, 0, 0]} rotation={[0, 0, 0]} scale={6}>
        <instancedMesh
            ref={logRef}
            geometry={logGeometry}
            args={[logGeometry, logMaterial, count]}
        />
        <instancedMesh
            ref={leaveRef}
            args={[leavesGeometry, leavesMaterial, count]}
        />
        </group>
    )
}