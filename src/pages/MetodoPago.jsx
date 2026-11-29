import SeccionInfo from '../components/molecules/SeccionInfo'
import SelectorPago from '../components/organisms/SelectorPago'
import DatosTransferencia from '../components/organisms/DatosTransferencia'

function MetodoPago() {
  return (
    <main>
      <SeccionInfo titulo="Métodos de pago">
        <p>Puedes pagar tu pedido con la opción que más te acomode. Elige un método para ver el detalle.</p>
      </SeccionInfo>
      <SelectorPago />
      <DatosTransferencia />
    </main>
  )
}

export default MetodoPago
