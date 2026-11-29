# Distribuidora de Gas El Volcán – Frontend (React + Vite)

Diseño del proyecto SemestralGas (Bootstrap, Atomic Design, tema claro/oscuro, carrito, favoritos, seguimiento) conectado al backend Spring Boot.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # producción
```

Requiere el backend corriendo en `http://localhost:8080` (otra URL: copia `.env.example` a `.env` y cambia `VITE_API_URL`).

**Credenciales:** `admin@duocuc.cl` / `admin1234` (panel de administración) · `cliente@gmail.com` / `cliente123`

**Conectado al backend:** login y registro (JWT), catálogo de productos y CRUD del panel admin.
**Solo en el navegador (sin backend):** carrito, favoritos, seguimiento, contacto y checkout.
Las imágenes de productos se asignan en el frontend según el nombre del producto.
