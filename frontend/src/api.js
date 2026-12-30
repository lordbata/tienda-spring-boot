// Todas las llamadas al backend Spring Boot viven aquí
const API = 'http://localhost:8080'

const mensajesPorEstado = {
  400: 'Revisa los datos del formulario.',
  401: 'Tu sesión expiró. Vuelve a iniciar sesión.',
  403: 'No tienes permiso para hacer esto.',
  404: 'El producto ya no existe.',
}

async function pedir(ruta, { metodo = 'GET', cuerpo, token } = {}) {
  const headers = {}
  if (cuerpo) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  const respuesta = await fetch(`${API}${ruta}`, {
    method: metodo,
    headers,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  })

  if (respuesta.status === 204) return null

  // Algunas respuestas de error (401, 403) llegan sin cuerpo
  const datos = await respuesta.json().catch(() => null)

  if (!respuesta.ok) {
    const error = new Error(datos?.error ?? mensajesPorEstado[respuesta.status] ?? `Error ${respuesta.status}`)
    error.status = respuesta.status
    // En un 400, el backend devuelve los errores por campo: { nombre: "...", precio: "..." }
    error.campos = respuesta.status === 400 && datos && !datos.error ? datos : null
    throw error
  }

  return datos
}

export const login = (usuario, password) =>
  pedir('/auth/login', { metodo: 'POST', cuerpo: { usuario, password } })

export const listarProductos = () => pedir('/productos')

export const crearProducto = (producto, token) =>
  pedir('/productos', { metodo: 'POST', cuerpo: producto, token })

export const actualizarProducto = (id, producto, token) =>
  pedir(`/productos/${id}`, { metodo: 'PUT', cuerpo: producto, token })

export const borrarProducto = (id, token) =>
  pedir(`/productos/${id}`, { metodo: 'DELETE', token })
