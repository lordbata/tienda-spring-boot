import { useEffect, useState } from 'react'
import { actualizarProducto, borrarProducto, crearProducto, listarProductos } from './api'
import { cerrarSesion, guardarSesion, leerSesion } from './sesion'
import Encabezado from './components/Encabezado'
import Login from './components/Login'
import ProductoCard from './components/ProductoCard'
import ProductoForm from './components/ProductoForm'

function App() {
  const [sesion, setSesion] = useState(leerSesion)
  const [vista, setVista] = useState('catalogo') // 'catalogo' o 'login'
  const [mensajeLogin, setMensajeLogin] = useState(null)

  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')

  // null = cerrado · { producto: null } = crear · { producto } = editar
  const [formulario, setFormulario] = useState(null)
  const [aviso, setAviso] = useState(null)

  function cargar() {
    listarProductos()
      .then((datos) => setProductos(datos))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }

  function reintentar() {
    setCargando(true)
    setError(null)
    cargar()
  }

  // Carga los productos una sola vez, al abrir la página
  useEffect(() => {
    cargar()
  }, [])

  // El aviso flotante desaparece solo después de unos segundos
  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => setAviso(null), 3500)
    return () => clearTimeout(temporizador)
  }, [aviso])

  // ----- Sesión -----
  function irALogin(mensaje = null) {
    setMensajeLogin(mensaje)
    setVista('login')
  }

  function entrar(token) {
    const nueva = guardarSesion(token)
    setSesion(nueva)
    setVista('catalogo')
    setAviso({ tipo: 'exito', texto: `Bienvenido, ${nueva.usuario}` })
  }

  function salir() {
    cerrarSesion()
    setSesion(null)
  }

  function sesionVencida() {
    salir()
    setFormulario(null)
    irALogin('Tu sesión expiró. Vuelve a iniciar sesión.')
  }

  // Si el token ya venció mientras la página estaba abierta, el backend responde 401
  function verificarSesion() {
    const actual = leerSesion()
    if (!actual) sesionVencida()
    return actual
  }

  // ----- CRUD -----
  async function guardar(datos) {
    const actual = verificarSesion()
    if (!actual) return
    const editando = formulario.producto

    try {
      if (editando) {
        const actualizado = await actualizarProducto(editando.id, datos, actual.token)
        setProductos((lista) => lista.map((p) => (p.id === actualizado.id ? actualizado : p)))
      } else {
        const creado = await crearProducto(datos, actual.token)
        setProductos((lista) => [...lista, creado])
      }
      setFormulario(null)
      setAviso({ tipo: 'exito', texto: editando ? 'Producto actualizado' : 'Producto creado' })
    } catch (err) {
      if (err.status === 401) return sesionVencida()
      throw err // el formulario muestra el error
    }
  }

  async function borrar(producto) {
    const actual = verificarSesion()
    if (!actual) return

    try {
      await borrarProducto(producto.id, actual.token)
      setProductos((lista) => lista.filter((p) => p.id !== producto.id))
      setAviso({ tipo: 'exito', texto: `"${producto.nombre}" eliminado` })
    } catch (err) {
      if (err.status === 401) return sesionVencida()
      setAviso({ tipo: 'error', texto: err.message })
    }
  }

  const visibles = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (vista === 'login') {
    return (
      <>
        <Encabezado sesion={null} />
        <Login mensaje={mensajeLogin} onEntrar={entrar} onVolver={() => setVista('catalogo')} />
      </>
    )
  }

  return (
    <>
      <Encabezado sesion={sesion} onLogin={() => irALogin()} onSalir={salir} />

      <main className="contenedor">
        <section className="titulo-seccion">
          <div>
            <h1>Productos</h1>
            <p className="subtitulo">
              {cargando ? 'Cargando…' : `${visibles.length} de ${productos.length} productos`}
            </p>
          </div>
          <div className="herramientas">
            <input
              className="buscador"
              type="search"
              placeholder="Buscar producto…"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {sesion && (
              <button className="boton" onClick={() => setFormulario({ producto: null })}>
                + Nuevo producto
              </button>
            )}
          </div>
        </section>

        {!sesion && (
          <div className="aviso aviso-info">
            Estás viendo el catálogo público. <button className="enlace" onClick={() => irALogin()}>Inicia sesión</button> para crear, editar o eliminar productos.
          </div>
        )}

        {error && (
          <div className="aviso aviso-error">
            <span>No se pudo conectar con la API ({error}). ¿Está encendido el backend?</span>
            <button className="boton" onClick={reintentar}>Reintentar</button>
          </div>
        )}

        {cargando && (
          <div className="grilla">
            {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="card card-cargando" />)}
          </div>
        )}

        {!cargando && !error && visibles.length === 0 && (
          <div className="aviso">
            {busqueda ? `No hay productos que coincidan con “${busqueda}”.` : 'Todavía no hay productos.'}
          </div>
        )}

        {!cargando && !error && visibles.length > 0 && (
          <div className="grilla">
            {visibles.map((p) => (
              <ProductoCard
                key={p.id}
                producto={p}
                sesion={sesion}
                onEditar={(producto) => setFormulario({ producto })}
                onBorrar={borrar}
              />
            ))}
          </div>
        )}
      </main>

      {formulario && (
        <ProductoForm
          producto={formulario.producto}
          onGuardar={guardar}
          onCancelar={() => setFormulario(null)}
        />
      )}

      {aviso && <div className={`toast toast-${aviso.tipo}`}>{aviso.texto}</div>}

      <footer className="pie">
        <div className="contenedor">
          Proyecto de práctica Full Stack ·{' '}
          <a href="https://github.com/lordbata/tienda-spring-boot" target="_blank" rel="noreferrer">
            Ver código en GitHub
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
