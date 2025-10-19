import { useGLTF } from '@react-three/drei'

useGLTF.preload('/minecraft_cat_lying.glb')

export function Cat() {
    const { nodes } = useGLTF('/minecraft_cat_lying.glb')

    // console.log(nodes);

    const geometry = nodes.Object_2.geometry
    const material = nodes.Object_2.material

    return (
        <mesh
            geometry={geometry} material={material} 
            position={[0, 0.01, 0]} scale={0.05} 
            rotation={[-Math.PI / 2, 0, Math.PI / 4]}   
        />
    )
}