import { useState } from 'react'
import { Link } from 'react-router-dom'
import SeccionInfo from '../components/molecules/SeccionInfo'
import ListaCarrito from '../components/organisms/ListaCarrito'
import FormularioCheckout from '../components/organisms/FormularioCheckout'
import { useCarrito } from '../context/CarritoContext'
import { useAuth } from '../context/AuthContext'

function Carrito() {
  const { items, confirmarPedido } = useCarrito()
  const { usuario } = useAuth()
  const [codigo, setCodigo] = useState(null)

  if (codigo) {
    return (
      <main>
        <SeccionInfo clase="seccion-carrito">
          <div className="pedido-confirmado">
            <h3>¡Pedido confirmado!</h3>
            <p>Guarda este código para seguir tu pedido:</p>
            <p className="codigo-generado">{codigo}</p>
            <br />
            <Link to="/seguimiento" className="boton-cta">Ir a seguimiento de pedido</Link>
          </div>
        </SeccionInfo>
      </main>
    )
  }

  return (
    <main>
      <SeccionInfo titulo="Tu carrito">
        <p>Revisa los productos que agregaste y confirma tu pedido.</p>
      </SeccionInfo>
      <SeccionInfo clase="seccion-carrito">
        {items.length === 0 ? (
          <div className="mensaje-carrito-vacio">
            <p>Tu carrito está vacío. Ve al <Link to="/productos">catálogo</Link> para agregar productos.</p>
          </div>
        ) : (
          <>
            <ListaCarrito />
            <h3 className="titulo-checkout">Datos de despacho y pago</h3>
            <FormularioCheckout inicial={usuario || {}} onConfirmar={(datos) => setCodigo(confirmarPedido(datos))} />
          </>
        )}
      </SeccionInfo>
    </main>
  )
}

export default Carrito
