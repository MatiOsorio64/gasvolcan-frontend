import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import MensajeGeneral from '../atoms/MensajeGeneral'
import { useFormulario } from '../../hooks/useFormulario'
import { validarContacto } from '../../utils/validaciones'
import { TIPOS_CONSULTA } from '../../data/opciones'

const inicial = { nombre: '', correo: '', telefono: '', tipoConsulta: '', mensaje: '' }

function FormularioContacto() {
  const { datos, errores, enviado, cambiar, enviar, reiniciar } = useFormulario(inicial, validarContacto)
  const hayErrores = Object.keys(errores).length > 0

  return (
    <Form className="formulario-contacto" onSubmit={enviar(() => reiniciar())} noValidate>
      <h3>Envíanos un mensaje</h3>
      <CampoFormulario controlId="nombre" label="Nombre" name="nombre" value={datos.nombre} onChange={cambiar} error={errores.nombre} placeholder="Tu nombre" />
      <CampoFormulario controlId="correo" label="Correo electrónico" name="correo" value={datos.correo} onChange={cambiar} error={errores.correo} placeholder="tucorreo@ejemplo.com" />
      <CampoFormulario controlId="telefono" label="Teléfono (opcional)" name="telefono" value={datos.telefono} onChange={cambiar} error={errores.telefono} placeholder="+56 9 1234 5678" />
      <CampoFormulario controlId="tipoConsulta" label="Tipo de consulta" select name="tipoConsulta" value={datos.tipoConsulta} onChange={cambiar} error={errores.tipoConsulta}>
        <option value="">Selecciona</option>
        {TIPOS_CONSULTA.map((t) => <option key={t}>{t}</option>)}
      </CampoFormulario>
      <CampoFormulario controlId="mensaje" label="Mensaje" as="textarea" rows={5} name="mensaje" value={datos.mensaje} onChange={cambiar} error={errores.mensaje} placeholder="Cuéntanos en qué te podemos ayudar" />
      {hayErrores && <MensajeGeneral tipo="error">Revisa los campos marcados en rojo antes de continuar.</MensajeGeneral>}
      {enviado && !hayErrores && <MensajeGeneral tipo="exito">¡Gracias! Tu mensaje fue enviado correctamente.</MensajeGeneral>}
      <Boton type="submit">Enviar mensaje</Boton>
    </Form>
  )
}

export default FormularioContacto
