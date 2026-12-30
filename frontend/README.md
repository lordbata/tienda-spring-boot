# Frontend: Tienda (React + Vite)

Interfaz web para la API de la tienda hecha con Spring Boot (carpeta raíz del repositorio).

## Funcionalidades

- Catálogo público de productos, con buscador.
- Login con **JWT**: el token se guarda en el navegador y se envía en el header `Authorization: Bearer ...`.
- Crear y editar productos (cualquier usuario con sesión).
- Eliminar productos (solo rol **ADMIN**; el backend responde 403 a los demás).
- Muestra los mensajes de validación del backend (400) y cierra la sesión si el token venció (401).

## Cómo ejecutarlo

Con el backend encendido en `http://localhost:8080`:

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. El backend solo acepta peticiones de ese origen (CORS).

## Cuentas de prueba

| Usuario | Contraseña | Rol |
|---|---|---|
| admin | admin123 | ADMIN: puede eliminar |
| pepe | pepe123 | USER: no puede eliminar |

## Estructura

```
src/
├── api.js          # llamadas al backend (fetch)
├── sesion.js       # guarda y lee el token JWT
├── App.jsx         # estado de la página y lógica del CRUD
├── index.css       # estilos
└── components/
    ├── Encabezado.jsx
    ├── Login.jsx
    ├── ProductoCard.jsx
    └── ProductoForm.jsx
```
