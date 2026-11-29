export const REGEX_SOLO_LETRAS = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/
export const REGEX_CORREO = /^[^\s@]+@(gmail\.com|outlook\.com|duocuc\.cl)$/i
export const REGEX_TELEFONO = /^\+569[0-9]{8}$/
export const REGEX_DIRECCION = /^[a-zA-Z0-9À-ÿ\s#.,-]+$/
export const REGEX_PASSWORD = /^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/
export const EDAD_MINIMA = 18
const MSG_CORREO = 'Solo se aceptan correos de Gmail, Outlook o DuocUC (ejemplo@gmail.com, ejemplo@outlook.com, ejemplo@duocuc.cl).'
const MSG_TELEFONO = 'Ingresa un teléfono chileno válido, con formato +56 9 1234 5678.'
const MSG_PASSWORD = 'La contraseña debe tener al menos 8 caracteres, incluyendo letras y números.'

export const telefonoValido = (t) => REGEX_TELEFONO.test((t || '').replace(/\s/g, ''))

export function calcularEdad(fechaTexto) {
  const nac = new Date(fechaTexto)
  if (isNaN(nac.getTime())) return null
  const hoy = new Date()
  let edad = hoy.getFullYear() - nac.getFullYear()
  if (hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) edad--
  return edad
}

const limpiar = (e) => Object.fromEntries(Object.entries(e).filter(([, m]) => m))

const validarTexto = (valor, vacio, invalido) => {
  const v = valor.trim()
  return v === '' ? vacio : !REGEX_SOLO_LETRAS.test(v) ? invalido : null
}
const validarCorreo = (valor) => {
  const v = valor.trim()
  return v === '' ? 'Ingresa tu correo electrónico.' : !REGEX_CORREO.test(v) ? MSG_CORREO : null
}
const validarPassword = (valor) =>
  valor.trim() === '' ? 'Ingresa una contraseña.' : !REGEX_PASSWORD.test(valor) ? MSG_PASSWORD : null
const validarDireccion = (valor) => {
  const v = valor.trim()
  return v === '' ? 'Ingresa tu dirección de despacho.' : !REGEX_DIRECCION.test(v) ? 'La dirección contiene caracteres no permitidos.' : null
}

export function validarLogin({ usuario, password }) {
  return limpiar({
    usuario: usuario.trim() === '' ? 'Este campo es obligatorio.' : !REGEX_CORREO.test(usuario.trim()) ? MSG_CORREO : null,
    password: password.trim() === '' ? 'Este campo es obligatorio.' : !REGEX_PASSWORD.test(password) ? MSG_PASSWORD : null,
  })
}

export function validarRegistro(d) {
  let errorEdad = null
  if (d.fechaNacimiento === '') errorEdad = 'Selecciona tu fecha de nacimiento.'
  else {
    const edad = calcularEdad(d.fechaNacimiento)
    if (edad === null || edad < 0) errorEdad = 'La fecha ingresada no es válida.'
    else if (edad < EDAD_MINIMA) errorEdad = `Debes tener al menos ${EDAD_MINIMA} años para registrarte.`
  }
  return limpiar({
    nombre: validarTexto(d.nombre, 'Ingresa tu nombre.', 'El nombre solo puede contener letras y espacios.'),
    apellido: validarTexto(d.apellido, 'Ingresa tu apellido.', 'El apellido solo puede contener letras y espacios.'),
    correo: validarCorreo(d.correo),
    telefono: d.telefono.trim() === '' ? 'Ingresa tu número de teléfono.' : !telefonoValido(d.telefono) ? MSG_TELEFONO : null,
    fechaNacimiento: errorEdad,
    comuna: d.comuna === '' ? 'Selecciona tu comuna de despacho.' : null,
    direccion: validarDireccion(d.direccion),
    tipoCliente: d.tipoCliente === '' ? 'Indica si el despacho es para hogar o comercio.' : null,
    cilindroHabitual: d.cilindroHabitual === '' ? 'Selecciona el cilindro que usas habitualmente.' : null,
    password: validarPassword(d.password),
    confirmarPassword: d.confirmarPassword.trim() === '' ? 'Confirma tu contraseña.' : d.confirmarPassword !== d.password ? 'Las contraseñas no coinciden.' : null,
  })
}

export function validarContacto(d) {
  const m = d.mensaje.trim()
  return limpiar({
    nombre: validarTexto(d.nombre, 'Ingresa tu nombre.', 'El nombre solo puede contener letras y espacios.'),
    correo: validarCorreo(d.correo),
    telefono: d.telefono.trim() !== '' && !telefonoValido(d.telefono) ? MSG_TELEFONO : null, // opcional
    tipoConsulta: d.tipoConsulta === '' ? 'Selecciona el tipo de consulta.' : null,
    mensaje: m === '' ? 'Escribe tu mensaje.' : m.length < 10 ? 'Tu mensaje debe tener al menos 10 caracteres.' : null,
  })
}

export function validarCheckout(d) {
  return limpiar({
    comuna: d.comuna === '' ? 'Selecciona tu comuna de despacho.' : null,
    direccion: validarDireccion(d.direccion),
    horario: d.horario === '' ? 'Selecciona un horario de entrega.' : null,
    metodoPago: d.metodoPago === '' ? 'Selecciona un método de pago.' : null,
  })
}

export const validarSeguimiento = ({ codigo }) =>
  limpiar({ codigo: codigo.trim() === '' ? 'Ingresa el número de tu pedido.' : null })

export function validarProducto(d) {
  return limpiar({
    nombre: d.nombre.trim().length < 3 ? 'El nombre debe tener al menos 3 caracteres.' : null,
    categoria: d.categoria === '' ? 'Seleccione una categoría.' : null,
    capacidad: d.capacidad === '' ? 'Seleccione la capacidad (o "No aplica").' : null,
    precio: d.precio === '' || !Number.isInteger(Number(d.precio)) || Number(d.precio) <= 0 ? 'El precio debe ser un entero mayor a 0.' : null,
    stock: d.stock === '' || !Number.isInteger(Number(d.stock)) || Number(d.stock) < 0 ? 'El stock debe ser un entero igual o mayor a 0.' : null,
    descripcion: d.descripcion.trim().length < 10 ? 'La descripción debe tener al menos 10 caracteres.' : null,
  })
}
