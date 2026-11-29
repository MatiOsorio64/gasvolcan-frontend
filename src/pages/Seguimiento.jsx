import { useState } from 'react'
import SeccionInfo from '../components/molecules/SeccionInfo'
import FormularioSeguimiento from '../components/organisms/FormularioSeguimiento'
import ResultadoSeguimiento from '../components/organisms/ResultadoSeguimiento'
import { useCarrito } from '../context/CarritoContext'

function Seguimiento() {
  const { buscarPedido } = useCarrito()
  const [busqueda, setBusqueda] = useState(null) 

  const buscar = (codigo) => setBusqueda({ codigo: codigo.trim().toUpperCase(), pedido: buscarPedido(codigo) })

  return (
    <main>
      <SeccionInfo titulo="Seguimiento de pedido">
        <p>Ingresa el número de tu pedido para revisar en qué etapa se encuentra tu entrega.</p>
      </SeccionInfo>
      <SeccionInfo clase="seccion-seguimiento">
        <FormularioSeguimiento onBuscar={buscar} />
        {busqueda?.pedido && <ResultadoSeguimiento codigo={busqueda.codigo} pedido={busqueda.pedido} />}
        {busqueda && !busqueda.pedido && (
          <p className="mensaje-error" role="alert">No encontramos ese número de pedido. Revisa que esté bien escrito.</p>
        )}
      </SeccionInfo>
    </main>
  )
}

export default Seguimiento
