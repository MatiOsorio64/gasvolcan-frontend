import { Link } from 'react-router-dom'
import Boton from '../atoms/Boton'
import Precio from '../atoms/Precio'
import ImagenProducto from '../atoms/ImagenProducto'
import BotonFavorito from '../molecules/BotonFavorito'
import { useCarrito } from '../../context/CarritoContext'
import { useFavoritos } from '../../context/FavoritosContext'

function TarjetaProducto({ id, imagen, nombre, descripcion, precio }) {
  const { agregar, cantidadDe } = useCarrito()
  const { esFavorito, alternarFavorito } = useFavoritos()
  const enCarrito = cantidadDe(id)

  return (
    <article className="tarjeta">
      <ImagenProducto src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
      <p className="descripcion">{descripcion}</p>
      <Precio valor={precio} />
      <Link to={`/producto/${id}`} className="enlace-detalle">Ver detalle</Link>
      <Boton clase="boton-agregar" onClick={() => agregar({ id, nombre, precio })}>Agregar al pedido</Boton>
      {enCarrito > 0 && <small className="en-carrito">En tu carrito: {enCarrito}</small>}
      <BotonFavorito activo={esFavorito(id)} onClick={() => alternarFavorito(id)} />
    </article>
  )
}

export default TarjetaProducto
