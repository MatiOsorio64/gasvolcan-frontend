export const ROLES = {
  ADMIN: 'admin',
  CLIENTE: 'cliente',
}

export const tieneRol = (usuario, rol) => usuario?.rol === rol

export const tieneAlgunRol = (usuario, roles = []) => roles.includes(usuario?.rol)

export const esAdmin = (usuario) => tieneRol(usuario, ROLES.ADMIN)

export const esCliente = (usuario) => tieneRol(usuario, ROLES.CLIENTE)

export const estaLogueado = (usuario) => Boolean(usuario)