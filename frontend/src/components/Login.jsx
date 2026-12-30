import { useState } from 'react'
import { login } from '../api'

function Login({ mensaje, onEntrar, onVolver }) {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setEnviando(true)
    setError(null)
    try {
      const { token } = await login(usuario, password)
      onEntrar(token)
    } catch (err) {
      setError(err.status ? err.message : 'No se pudo conectar con la API.')
      setEnviando(false)
    }
  }

  function usarCuenta(u, p) {
    setUsuario(u)
    setPassword(p)
  }

  return (
    <div className="login-fondo">
      <form className="login-caja" onSubmit={enviar}>
        <h1>Iniciar sesión</h1>
        <p className="subtitulo">Accede para crear, editar o eliminar productos.</p>

        {mensaje && <div className="aviso aviso-info">{mensaje}</div>}
        {error && <div className="aviso aviso-error">{error}</div>}

        <label className="campo">
          <span>Usuario</span>
          <input value={usuario} onChange={(e) => setUsuario(e.target.value)} autoComplete="username" autoFocus />
        </label>

        <label className="campo">
          <span>Contraseña</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        <button className="boton boton-ancho" disabled={enviando || !usuario || !password}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>

        <div className="cuentas-demo">
          <span>Cuentas de prueba:</span>
          <button type="button" className="enlace" onClick={() => usarCuenta('admin', 'admin123')}>
            admin / admin123 <em>(ADMIN: puede eliminar)</em>
          </button>
          <button type="button" className="enlace" onClick={() => usarCuenta('pepe', 'pepe123')}>
            pepe / pepe123 <em>(USER: no puede eliminar)</em>
          </button>
        </div>

        <button type="button" className="enlace volver" onClick={onVolver}>
          ← Volver al catálogo
        </button>
      </form>
    </div>
  )
}

export default Login
