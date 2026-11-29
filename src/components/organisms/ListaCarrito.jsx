import ItemCarrito from '../molecules/ItemCarrito'
import Boton from '../atoms/Boton'
import { formatearPrecio } from '../../utils/formato'
import { useCarrito } from '../../context/CarritoContext'

function ListaCarrito() {
  const { items, cambiarCantidad, quitar, vaciar, total } = useCarrito()
  return (
    <>
      <ul className="lista-carrito">
        {items.map((i) => <ItemCarrito key={i.id} item={i} onCambiarCantidad={cambiarCantidad} onQuitar={quitar} />)}
      </ul>
      <div className="resumen-carrito">
        <p className="carrito-total">Total: <span>{formatearPrecio(total)}</span></p>
        <Boton clase="boton-vaciar" onClick={vaciar}>Vaciar carrito</Boton>
      </div>
    </>
  )
}

export default ListaCarrito
