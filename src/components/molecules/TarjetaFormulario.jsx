function TarjetaFormulario({ titulo, subtitulo, ancha = false, children, enlaces }) {
  return (
    <section className="seccion-login">
      <div className={`tarjeta-login ${ancha ? 'tarjeta-registro' : ''}`}>
        <h2>{titulo}</h2>
        <p className="login-subtitulo">{subtitulo}</p>
        {children}
        <div className="login-enlaces">{enlaces}</div>
      </div>
    </section>
  )
}

export default TarjetaFormulario
