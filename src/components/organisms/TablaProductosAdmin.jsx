import { Table } from 'react-bootstrap'
import Boton from '../atoms/Boton'
import { formatearPrecio } from '../../utils/formato'

function TablaProductosAdmin({ productos, onEditar, onEliminar }) {
  return (
    <Table responsive striped bordered hover size="sm">
      <thead><tr><th>Producto</th><th>Categoría</th><th>Capacidad</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id}>
            <td>{p.nombre}</td><td>{p.categoria}</td><td>{p.capacidad}</td><td>{formatearPrecio(p.precio)}</td><td>{p.stock}</td>
            <td>
              <Boton clase="boton-mini" onClick={() => onEditar(p)}>Editar</Boton>{' '}
              <Boton clase="boton-mini quitar" onClick={() => onEliminar(p.id)}>Eliminar</Boton>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default TablaProductosAdmin
