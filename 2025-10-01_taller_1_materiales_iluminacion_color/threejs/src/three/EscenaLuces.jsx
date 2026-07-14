// Presets de iluminación (luz principal + relleno + ambiental).
// Data-driven para evitar duplicar el JSX de cada preset.
const LIGHT_PRESETS = {
  day: {
    key: { position: [5, 5, 5], intensity: 1.2, color: '#ffffff' },
    fill: { position: [-5, 2, 2], intensity: 0.6, color: '#a0c8ff' },
    ambient: { intensity: 0.4 },
  },
  sunset: {
    key: { position: [5, 3, 3], intensity: 1.0, color: '#ffb347' },
    fill: { position: [-5, 2, 2], intensity: 0.5, color: '#4a90e2' },
    ambient: { intensity: 0.7, color: '#ffe5b4' },
  },
}

export default function EscenaLuces({ preset = 'day' }) {
  const cfg = LIGHT_PRESETS[preset]
  if (!cfg) return null

  return (
    <>
      <directionalLight
        position={cfg.key.position}
        intensity={cfg.key.intensity}
        color={cfg.key.color}
        castShadow
      />
      <directionalLight
        position={cfg.fill.position}
        intensity={cfg.fill.intensity}
        color={cfg.fill.color}
      />
      <ambientLight intensity={cfg.ambient.intensity} color={cfg.ambient.color} />
    </>
  )
}
