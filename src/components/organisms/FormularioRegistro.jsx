import { useState } from 'react'
import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import MensajeGeneral from '../atoms/MensajeGeneral'
import { useFormulario } from '../../hooks/useFormulario'
import { validarRegistro } from '../../utils/validaciones'
import { useAuth } from '../../context/AuthContext'
import { mensajeError } from '../../services/api'
import { COMUNAS, TIPOS_CLIENTE, CILINDROS } from '../../data/opciones'

const inicial = { nombre: '', apellido: '', correo: '', telefono: '', fechaNacimiento: '', comuna: '', direccion: '', tipoCliente: '', cilindroHabitual: '', password: '', confirmarPassword: '' }

function FormularioRegistro() {
  const { registro } = useAuth()
  const [exito, setExito] = useState(false)
  const [fallo, setFallo] = useState('')
  const { datos, errores, cambiar, enviar, reiniciar } = useFormulario(inicial, validarRegistro)
  const hayErrores = Object.keys(errores).length > 0
  const c = { onChange: cambiar }

  const crear = async (d) => {
    try {
      await registro(`${d.nombre} ${d.apellido}`.trim(), d.correo, d.password)
      setFallo('')
      setExito(true)
      reiniciar()
    } catch (e) {
      setExito(false)
      setFallo(mensajeError(e))
    }
  }

  return (
    <Form onSubmit={enviar(crear)} noValidate>
      <div className="fila-formulario">
        <CampoFormulario controlId="nombre" label="Nombre" name="nombre" value={datos.nombre} error={errores.nombre} placeholder="Juan" {...c} />
        <CampoFormulario controlId="apellido" label="Apellido" name="apellido" value={datos.apellido} error={errores.apellido} placeholder="Pérez" {...c} />
      </div>
      <CampoFormulario controlId="correo" label="Correo electrónico" name="correo" value={datos.correo} error={errores.correo} placeholder="ejemplo@correo.com" {...c} />
      <div className="fila-formulario">
        <CampoFormulario controlId="telefono" label="Teléfono" name="telefono" value={datos.telefono} error={errores.telefono} placeholder="+56 9 1234 5678" {...c} />
        <CampoFormulario controlId="fechaNacimiento" label="Fecha de nacimiento" type="date" name="fechaNacimiento" value={datos.fechaNacimiento} error={errores.fechaNacimiento} {...c} />
      </div>
      <CampoFormulario controlId="comuna" label="Comuna de despacho" select name="comuna" value={datos.comuna} error={errores.comuna} {...c}>
        <option value="">Selecciona tu comuna</option>
        {COMUNAS.map((x) => <option key={x}>{x}</option>)}
      </CampoFormulario>
      <CampoFormulario controlId="direccion" label="Dirección (calle y número)" name="direccion" value={datos.direccion} error={errores.direccion} placeholder="Av. Libertad 450" {...c} />
      <div className="fila-formulario">
        <CampoFormulario controlId="tipoCliente" label="Tipo de cliente" select name="tipoCliente" value={datos.tipoCliente} error={errores.tipoCliente} {...c}>
          <option value="">Selecciona</option>
          {TIPOS_CLIENTE.map((x) => <option key={x}>{x}</option>)}
        </CampoFormulario>
        <CampoFormulario controlId="cilindroHabitual" label="Cilindro habitual" select name="cilindroHabitual" value={datos.cilindroHabitual} error={errores.cilindroHabitual} {...c}>
          <option value="">Selecciona</option>
          {CILINDROS.map((x) => <option key={x}>{x}</option>)}
        </CampoFormulario>
      </div>
      <CampoFormulario controlId="password" label="Contraseña" type="password" name="password" value={datos.password} error={errores.password} placeholder="Mínimo 8 caracteres" {...c} />
      <CampoFormulario controlId="confirmarPassword" label="Confirmar contraseña" type="password" name="confirmarPassword" value={datos.confirmarPassword} error={errores.confirmarPassword} placeholder="Repite tu contraseña" {...c} />
      {hayErrores && <MensajeGeneral tipo="error">Revisa los campos marcados en rojo antes de continuar.</MensajeGeneral>}
      {fallo && !hayErrores && <MensajeGeneral tipo="error">{fallo}</MensajeGeneral>}
      {exito && !hayErrores && <MensajeGeneral tipo="exito">¡Cuenta creada correctamente! Ya puedes iniciar sesión.</MensajeGeneral>}
      <Boton type="submit" clase="boton-cta boton-login">Registrarme</Boton>
    </Form>
  )
}

export default FormularioRegistro
