import { useState } from 'react'
import { Link } from 'react-router-dom'
import Boton from '../atoms/Boton'
import Precio from '../atoms/Precio'
import ImagenProducto from '../atoms/ImagenProducto'
import { useCarrito } from '../../context/CarritoContext'

function DetalleProducto({ producto }) {
  const { agregar } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  const [mensaje, setMensaje] = useState('')

  const agregarAlPedido = () => {
    agregar(producto, cantidad)
    setMensaje(`${cantidad} x ${producto.nombre} se agregó al carrito.`)
  }

  return (
    <div className="detalle-producto">
      <ImagenProducto src={producto.imagen} alt={producto.nombre} tamano={300} />
      <div>
        <span className="etiqueta-categoria">{producto.categoria}</span>
        <p>{producto.descripcion}</p>
        <p>Capacidad: {producto.capacidad} · Stock: {producto.stock} unidades</p>
        <Precio valor={producto.precio} />
        <label htmlFor="cantidad">Cantidad: </label>{' '}
        <input id="cantidad" type="number" min="1" max={Math.max(1, producto.stock)} value={cantidad}
          onChange={(e) => setCantidad(Math.min(Math.max(1, producto.stock), Math.max(1, Number(e.target.value))))} />
        <p>
          <Boton onClick={agregarAlPedido}>Agregar al pedido</Boton>{' '}
          <Link to="/productos" className="enlace-detalle">← Volver al catálogo</Link>
        </p>
        {mensaje && <p role="status" className="mensaje-general exito">{mensaje}</p>}
      </div>
    </div>
  )
}

export default DetalleProducto
