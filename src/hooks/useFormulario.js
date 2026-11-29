import { useState } from 'react'

// Maneja datos, errores y envío de cualquier formulario.
export function useFormulario(inicial, validar) {
  const [datos, setDatos] = useState(inicial)
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setDatos((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }))
  }

  const enviar = (onValido) => (e) => {
    e.preventDefault()
    const err = validar(datos)
    setErrores(err)
    if (Object.keys(err).length === 0) {
      onValido(datos)
      setEnviado(true)
    } else {
      setEnviado(false)
    }
  }

  const reiniciar = (nuevos = inicial) => { setDatos(nuevos); setErrores({}) }

  return { datos, errores, enviado, cambiar, enviar, reiniciar }
}
