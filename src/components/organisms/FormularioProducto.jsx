import { Form } from 'react-bootstrap'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { useFormulario } from '../../hooks/useFormulario'
import { validarProducto } from '../../utils/validaciones'
import { CATEGORIAS, CAPACIDADES } from '../../data/opciones'

const vacio = { nombre: '', categoria: '', capacidad: '', precio: '', stock: '', descripcion: '' }

function FormularioProducto({ productoEditar, onGuardar, onCancelar }) {
  const inicial = productoEditar ? { ...productoEditar, precio: String(productoEditar.precio), stock: String(productoEditar.stock) } : vacio
  const { datos, errores, cambiar, enviar, reiniciar } = useFormulario(inicial, validarProducto)

  const guardar = (d) => {
    onGuardar({ nombre: d.nombre.trim(), categoria: d.categoria, capacidad: d.capacidad, precio: Number(d.precio), stock: Number(d.stock), descripcion: d.descripcion.trim() })
    reiniciar(vacio)
  }

  return (
    <Form onSubmit={enviar(guardar)} noValidate>
      <CampoFormulario controlId="prodNombre" label="Nombre del producto" name="nombre" value={datos.nombre} onChange={cambiar} error={errores.nombre} />
      <div className="fila-formulario">
        <CampoFormulario controlId="prodCategoria" label="Categoría" select name="categoria" value={datos.categoria} onChange={cambiar} error={errores.categoria}>
          <option value="">Selecciona</option>
          {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
        </CampoFormulario>
        <CampoFormulario controlId="prodCapacidad" label="Capacidad" select name="capacidad" value={datos.capacidad} onChange={cambiar} error={errores.capacidad}>
          <option value="">Selecciona</option>
          {CAPACIDADES.map((c) => <option key={c}>{c}</option>)}
        </CampoFormulario>
      </div>
      <div className="fila-formulario">
        <CampoFormulario controlId="prodPrecio" label="Precio (CLP)" type="number" name="precio" value={datos.precio} onChange={cambiar} error={errores.precio} />
        <CampoFormulario controlId="prodStock" label="Stock disponible" type="number" name="stock" value={datos.stock} onChange={cambiar} error={errores.stock} />
      </div>
      <CampoFormulario controlId="prodDescripcion" label="Descripción" as="textarea" rows={3} name="descripcion" value={datos.descripcion} onChange={cambiar} error={errores.descripcion} />
      <Boton type="submit">{productoEditar ? 'Guardar cambios' : 'Agregar producto'}</Boton>{' '}
      {productoEditar && <Boton clase="boton-vaciar" onClick={onCancelar}>Cancelar</Boton>}
    </Form>
  )
}

export default FormularioProducto
