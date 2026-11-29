import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { useFormulario } from '../../hooks/useFormulario'
import { validarSeguimiento } from '../../utils/validaciones'

function FormularioSeguimiento({ onBuscar }) {
  const { datos, errores, cambiar, enviar } = useFormulario({ codigo: '' }, validarSeguimiento)
  return (
    <Form id="form-seguimiento" onSubmit={enviar(({ codigo }) => onBuscar(codigo))} noValidate>
      <CampoFormulario controlId="codigo" label="Número de pedido" name="codigo" value={datos.codigo} onChange={cambiar} error={errores.codigo} placeholder="Ej: VOLCAN-1024" />
      <Boton type="submit">Buscar pedido</Boton>
    </Form>
  )
}

export default FormularioSeguimiento
