function PasoPedido({ icono, titulo, texto, activo }) {
  return (
    <li className={`paso ${activo ? 'activo' : ''}`}>
      <span className="paso-icono">{icono}</span>
      <div><strong>{titulo}</strong><p>{texto}</p></div>
    </li>
  )
}

export default PasoPedido
