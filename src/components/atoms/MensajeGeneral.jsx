function MensajeGeneral({ tipo, children }) {
  return <p className={`mensaje-general ${tipo}`} aria-live="polite">{children}</p>
}

export default MensajeGeneral
