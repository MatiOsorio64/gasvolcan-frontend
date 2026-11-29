import { createContext, useContext, useState } from 'react'
import AuthService from '../services/AuthService'

const AuthContext = createContext(null)
const CLAVE = 'gv_sesion'

const leerSesion = () => {
  try { return JSON.parse(localStorage.getItem(CLAVE)) } catch { return null }
}

// El backend entrega rol en mayúsculas (ADMIN / CLIENTE); la interfaz usa minúsculas.
const aUsuario = (data) => ({ ...data, rol: String(data.rol || '').toLowerCase() })

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerSesion)

  const guardar = (data) => {
    const sesion = aUsuario(data)
    localStorage.setItem(CLAVE, JSON.stringify(sesion))
    setUsuario(sesion)
    return sesion
  }

  // Lanza el error si el backend rechaza las credenciales o no responde.
  const login = async (correo, password) => {
    const { data } = await AuthService.login(correo.trim().toLowerCase(), password)
    return guardar(data)
  }

  const registro = (nombre, correo, password) =>
    AuthService.registro(nombre, correo.trim().toLowerCase(), password).then((res) => res.data)

  const logout = () => { localStorage.removeItem(CLAVE); setUsuario(null) }

  return <AuthContext.Provider value={{ usuario, login, registro, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
