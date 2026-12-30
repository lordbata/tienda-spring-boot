function Encabezado({ sesion, onLogin, onSalir }) {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado-fila">
        <div className="marca">
          <span className="marca-logo">T</span>
          <span className="marca-nombre">Tienda</span>
          <span className="etiqueta">Spring Boot · React · PostgreSQL</span>
        </div>

        {sesion ? (
          <div className="usuario">
            <span className="usuario-nombre">{sesion.usuario}</span>
            <span className={sesion.esAdmin ? 'rol rol-admin' : 'rol'}>{sesion.esAdmin ? 'ADMIN' : 'USER'}</span>
            <button className="boton boton-secundario" onClick={onSalir}>Salir</button>
          </div>
        ) : (
          onLogin && <button className="boton" onClick={onLogin}>Iniciar sesión</button>
        )}
      </div>
    </header>
  )
}

export default Encabezado
