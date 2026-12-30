import { useState } from 'react'

// Formulario en una ventana (modal) para crear o editar un producto
function ProductoForm({ producto, onGuardar, onCancelar }) {
  const [nombre, setNombre] = useState(producto?.nombre ?? '')
  const [precio, setPrecio] = useState(producto?.precio ?? '')
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setEnviando(true)
    setErrores({})
    try {
      await onGuardar({ nombre, precio: Number(precio) })
    } catch (err) {
      // Muestra los mensajes de validación que devuelve Spring (@NotBlank, @Positive...)
      setErrores(err.campos ?? { general: err.message })
      setEnviando(false)
    }
  }

  return (
    <div className="modal-fondo" onClick={onCancelar}>
      {/* noValidate: dejamos que valide el backend, para ver sus mensajes */}
      <form className="modal" onSubmit={enviar} onClick={(e) => e.stopPropagation()} noValidate>
        <h2>{producto ? 'Editar producto' : 'Nuevo producto'}</h2>

        {errores.general && <div className="aviso aviso-error">{errores.general}</div>}

        <label className="campo">
          <span>Nombre</span>
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoFocus />
          {errores.nombre && <small className="error-campo">{errores.nombre}</small>}
        </label>

        <label className="campo">
          <span>Precio (USD)</span>
          <input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          {errores.precio && <small className="error-campo">{errores.precio}</small>}
        </label>

        <div className="modal-acciones">
          <button type="button" className="boton boton-secundario" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="boton" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProductoForm
