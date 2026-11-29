import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { tieneRol } from '../utils/permisos'

function RutaPrivada({ rol }) {
  const { usuario } = useAuth()
  const ubicacion = useLocation()

  if (!usuario) return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />
  if (rol && !tieneRol(usuario, rol)) return <Navigate to="/" replace />

  return <Outlet />
}

export default RutaPrivada