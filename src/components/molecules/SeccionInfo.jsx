function SeccionInfo({ clase = 'seccion-info', id, titulo, children }) {
  return (
    <section id={id} className={clase}>
      {titulo && <h2>{titulo}</h2>}
      {children}
    </section>
  )
}

export default SeccionInfo
