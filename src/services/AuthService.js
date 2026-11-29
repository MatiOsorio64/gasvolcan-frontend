import api from './api'

const AuthService = {
  login: (correo, contrasena) => api.post('/auth/login', { correo, contrasena }),
  registro: (nombre, correo, contrasena) => api.post('/auth/registro', { nombre, correo, contrasena }),
}

export default AuthService
