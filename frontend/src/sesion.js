// Guarda y lee el token JWT en el navegador
const CLAVE = 'tienda.token'

// El payload de un JWT no está encriptado: es Base64, así que se puede leer sin la clave.
// Solo lo usamos para mostrar datos (usuario, rol). Quien valida la firma es el backend.
function leerPayload(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

export function leerSesion() {
  const token = localStorage.getItem(CLAVE)
  if (!token) return null

  const payload = leerPayload(token)
  const vencido = !payload || payload.exp * 1000 < Date.now()
  if (vencido) {
    localStorage.removeItem(CLAVE)
    return null
  }

  return {
    token,
    usuario: payload.sub,
    esAdmin: (payload.roles ?? []).includes('ROLE_ADMIN'),
  }
}

export function guardarSesion(token) {
  localStorage.setItem(CLAVE, token)
  return leerSesion()
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE)
}
