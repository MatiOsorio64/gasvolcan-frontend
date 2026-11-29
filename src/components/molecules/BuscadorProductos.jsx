import { Form } from 'react-bootstrap'

function BuscadorProductos({ valor, onCambiar }) {
  return (
    <Form.Control type="search" className="buscador" placeholder="Buscar producto..." aria-label="Buscar producto"
      value={valor} onChange={(e) => onCambiar(e.target.value)} />
  )
}

export default BuscadorProductos
