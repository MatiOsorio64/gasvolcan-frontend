import TarjetaProducto from './TarjetaProducto'

function GaleriaProductos({ productos }) {
  if (productos.length === 0) return <p>No se encontraron productos.</p>
  return (
    <div className="tarjetas-productos">
      {productos.map((p) => <TarjetaProducto key={p.id} {...p} />)}
    </div>
  )
}

export default GaleriaProductos
