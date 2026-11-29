import { formatearPrecio } from '../../utils/formato'

function Precio({ valor, clase = 'precio' }) {
  return <p className={clase}>{formatearPrecio(valor)}</p>
}

export default Precio
