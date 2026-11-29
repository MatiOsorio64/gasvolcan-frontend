function TarjetaPago({ metodo, activa, onSeleccionar }) {
  return (
    <article className={`tarjeta-pago ${activa ? 'seleccionada' : ''}`} onClick={() => onSeleccionar(metodo.id)} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSeleccionar(metodo.id)}>
      <span className="pago-icono">{metodo.icono}</span>
      <h3>{metodo.titulo}</h3>
      <p>{metodo.texto}</p>
    </article>
  )
}

export default TarjetaPago
