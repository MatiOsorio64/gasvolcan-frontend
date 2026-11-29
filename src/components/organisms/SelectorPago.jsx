import { useState } from 'react'
import TarjetaPago from '../molecules/TarjetaPago'
import { METODOS_PAGO } from '../../data/opciones'

function SelectorPago() {
  const [seleccionado, setSeleccionado] = useState(null)
  const metodo = METODOS_PAGO.find((m) => m.id === seleccionado)

  return (
    <section className="seccion-pago">
      <div className="tarjetas-pago">
        {METODOS_PAGO.map((m) => <TarjetaPago key={m.id} metodo={m} activa={m.id === seleccionado} onSeleccionar={setSeleccionado} />)}
      </div>
      {metodo && (
        <div className="detalle-pago">
          <h3>{metodo.titulo}</h3>
          <p>{metodo.texto}</p>
        </div>
      )}
    </section>
  )
}

export default SelectorPago
