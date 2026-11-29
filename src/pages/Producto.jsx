import { useParams, Link } from 'react-router-dom'
import SeccionInfo from '../components/molecules/SeccionInfo'
import DetalleProducto from '../components/organisms/DetalleProducto'
import { useProductos } from '../context/ProductosContext'

function Producto() {
  const { id } = useParams()
  const { buscarPorId } = useProductos()
  const producto = buscarPorId(id)

  if (!producto) {
    return (
      <main>
        <SeccionInfo titulo="Producto no encontrado">
          <p>El producto que buscas no existe.</p>
          <Link to="/productos" className="boton-cta">Volver al catálogo</Link>
        </SeccionInfo>
      </main>
    )
  }

  return (
    <main>
      <SeccionInfo clase="seccion-productos" titulo={producto.nombre}>
        <DetalleProducto key={producto.id} producto={producto} />
      </SeccionInfo>
    </main>
  )
}

export default Producto
