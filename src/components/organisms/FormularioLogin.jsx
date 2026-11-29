import { useState } from 'react'
import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import MensajeGeneral from '../atoms/MensajeGeneral'
import { useFormulario } from '../../hooks/useFormulario'
import { validarLogin } from '../../utils/validaciones'
import { useAuth } from '../../context/AuthContext'
import { mensajeError } from '../../services/api'

function FormularioLogin({ onExito }) {
  const { login } = useAuth()
  const [fallo, setFallo] = useState('')
  const { datos, errores, cambiar, enviar } = useFormulario({ usuario: '', password: '' }, validarLogin)
  const hayErrores = Object.keys(errores).length > 0

  const intentar = async ({ usuario, password }) => {
    try {
      const u = await login(usuario, password)
      setFallo('')
      onExito?.(u)
    } catch (e) {
      setFallo(mensajeError(e))
    }
  }

  return (
    <Form onSubmit={enviar(intentar)} noValidate>
      <CampoFormulario controlId="usuario" label="Correo electrónico o usuario" name="usuario" value={datos.usuario} onChange={cambiar} error={errores.usuario} placeholder="ejemplo@correo.com" />
      <CampoFormulario controlId="password" label="Contraseña" type="password" name="password" value={datos.password} onChange={cambiar} error={errores.password} placeholder="Mínimo 8 caracteres" />
      {hayErrores && <MensajeGeneral tipo="error">Revisa los campos marcados en rojo antes de continuar.</MensajeGeneral>}
      {fallo && !hayErrores && <MensajeGeneral tipo="error">{fallo}</MensajeGeneral>}
      <Boton type="submit" clase="boton-cta boton-login">Iniciar sesión</Boton>
    </Form>
  )
}

export default FormularioLogin
