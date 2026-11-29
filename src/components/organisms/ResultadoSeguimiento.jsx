import PasoPedido from '../molecules/PasoPedido'
import { formatearPrecio } from '../../utils/formato'

function ResultadoSeguimiento({ codigo, pedido }) {
  return (
    <div className="resultado-seguimiento">
      <h3>Pedido {codigo}</h3>
      <ul className="lista-carrito">
        {pedido.productos.map((p) => (
          <li key={p.id} className="item-carrito"><span>{p.nombre} x{p.cantidad}</span><strong>{formatearPrecio(p.precio * p.cantidad)}</strong></li>
        ))}
      </ul>
      <p className="carrito-total">Total: {formatearPrecio(pedido.total)}</p>
      <ul className="pasos-pedido">
        <PasoPedido activo icono="✔" titulo="Pedido recibido" texto="Registramos tu solicitud correctamente." />
        <PasoPedido activo icono="✔" titulo="Preparando pedido" texto="Tu cilindro está siendo alistado en bodega." />
        <PasoPedido activo icono="🚚" titulo="En camino" texto="El camión salió a repartir hacia tu dirección." />
        <PasoPedido icono="🏠" titulo="Entregado" texto="Aún no se registra la entrega." />
      </ul>
    </div>
  )
}

export default ResultadoSeguimiento
