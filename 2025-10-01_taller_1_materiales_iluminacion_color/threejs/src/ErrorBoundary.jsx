import { Component } from 'react'

// Captura los errores que lanzan los cargadores de assets (useGLTF / useTexture)
// al suspender. Sin esto, un modelo o textura que no carga deja la escena en
// blanco sin ningún mensaje, tragándose el error de forma silenciosa.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // Propaga el error a la consola en vez de descartarlo en silencio.
    console.error('Error al renderizar la escena 3D:', error, info)
    this.props.onError?.(error, info)
  }

  render() {
    if (this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error)
      }
      return (
        <div
          role="alert"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: 24,
            fontFamily: 'sans-serif',
            color: '#b00020',
            background: '#1a1a1a',
            textAlign: 'center',
          }}
        >
          <strong>No se pudo cargar la escena 3D.</strong>
          <span style={{ color: '#ddd' }}>{String(this.state.error?.message || this.state.error)}</span>
          <span style={{ color: '#888', fontSize: 12 }}>
            Revisa que los modelos y texturas existan en la carpeta <code>public/</code>.
          </span>
        </div>
      )
    }

    return this.props.children
  }
}
