import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

// Carga un modelo glTF. Si `spin` es distinto de 0 rota de forma continua
// alrededor del eje Y a esa velocidad (rad/s). Unifica los antiguos
// componentes `Modelo` (estático) y `ModeloAnimado` (rotando).
export default function Modelo({ url, scale = 1, position = [0, 0, 0], spin = 0 }) {
  const { scene } = useGLTF(url)
  const ref = useRef()

  useFrame((_, delta) => {
    if (spin && ref.current) {
      ref.current.rotation.y += delta * spin
    }
  })

  return <primitive ref={ref} object={scene} scale={scale} position={position} />
}
