import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import MensajeGeneral from '../atoms/MensajeGeneral'
import { useFormulario } from '../../hooks/useFormulario'
import { validarCheckout } from '../../utils/validaciones'
import { COMUNAS, HORARIOS, METODOS_PAGO } from '../../data/opciones'

function FormularioCheckout({ onConfirmar, inicial = {} }) {
  const { datos, errores, cambiar, enviar } = useFormulario(
    { comuna: inicial.comuna || '', direccion: inicial.direccion || '', horario: '', metodoPago: '' }, validarCheckout)
  const hayErrores = Object.keys(errores).length > 0

  return (
    <Form className="formulario-checkout" onSubmit={enviar(onConfirmar)} noValidate>
      <CampoFormulario controlId="chComuna" label="Comuna de despacho" select name="comuna" value={datos.comuna} onChange={cambiar} error={errores.comuna}>
        <option value="">Selecciona tu comuna</option>
        {COMUNAS.map((c) => <option key={c}>{c}</option>)}
      </CampoFormulario>
      <CampoFormulario controlId="chDireccion" label="Dirección (calle y número)" name="direccion" value={datos.direccion} onChange={cambiar} error={errores.direccion} placeholder="Av. Libertad 450" />
      <CampoFormulario controlId="chHorario" label="Horario de entrega" select name="horario" value={datos.horario} onChange={cambiar} error={errores.horario}>
        <option value="">Selecciona un horario</option>
        {HORARIOS.map((h) => <option key={h}>{h}</option>)}
      </CampoFormulario>
      <CampoFormulario controlId="chPago" label="Método de pago" select name="metodoPago" value={datos.metodoPago} onChange={cambiar} error={errores.metodoPago}>
        <option value="">Selecciona un método</option>
        {METODOS_PAGO.map((m) => <option key={m.id}>{m.titulo}</option>)}
      </CampoFormulario>
      {hayErrores && <MensajeGeneral tipo="error">Revisa los campos marcados en rojo antes de continuar.</MensajeGeneral>}
      <Boton type="submit">Confirmar pedido</Boton>
    </Form>
  )
}

export default FormularioCheckout
