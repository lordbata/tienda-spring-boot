import { useState } from 'react'

const formatoPrecio = new Intl.NumberFormat('es', { style: 'currency', currency: 'USD' })

function ProductoCard({ producto, sesion, onEditar, onBorrar }) {
  const [confirmando, setConfirmando] = useState(false)

  return (
    <article className="card">
      <div className="card-icono">{producto.nombre.charAt(0)}</div>
      <div className="card-cuerpo">
        <h3 className="card-nombre">{producto.nombre}</h3>
        <span className="card-id">#{producto.id}</span>
      </div>
      <p className="card-precio">{formatoPrecio.format(producto.precio)}</p>

      {/* Las acciones solo aparecen con sesión; eliminar, solo para ADMIN */}
      {sesion && !confirmando && (
        <div className="card-acciones">
          <button className="boton-chico" onClick={() => onEditar(producto)}>Editar</button>
          {sesion.esAdmin && (
            <button className="boton-chico peligro" onClick={() => setConfirmando(true)}>Eliminar</button>
          )}
        </div>
      )}

      {confirmando && (
        <div className="card-acciones">
          <span className="confirmar-texto">¿Eliminar?</span>
          <button className="boton-chico" onClick={() => setConfirmando(false)}>No</button>
          <button className="boton-chico peligro-lleno" onClick={() => onBorrar(producto)}>Sí</button>
        </div>
      )}
    </article>
  )
}

export default ProductoCard
