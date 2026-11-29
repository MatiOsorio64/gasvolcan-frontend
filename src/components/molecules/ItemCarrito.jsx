import Boton from '../atoms/Boton'
import { formatearPrecio } from '../../utils/formato'

function ItemCarrito({ item, onCambiarCantidad, onQuitar }) {
  return (
    <li className="item-carrito">
      <span>{item.nombre}</span>
      <span className="item-acciones">
        <Boton clase="boton-mini" aria-label={`Disminuir ${item.nombre}`} onClick={() => onCambiarCantidad(item.id, item.cantidad - 1)}>−</Boton>
        <span className="cantidad">{item.cantidad}</span>
        <Boton clase="boton-mini" aria-label={`Aumentar ${item.nombre}`} onClick={() => onCambiarCantidad(item.id, item.cantidad + 1)}>+</Boton>
        <strong>{formatearPrecio(item.precio * item.cantidad)}</strong>
        <Boton clase="boton-mini quitar" onClick={() => onQuitar(item.id)}>Quitar</Boton>
      </span>
    </li>
  )
}

export default ItemCarrito
