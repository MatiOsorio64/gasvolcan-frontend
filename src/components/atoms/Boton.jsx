function Boton({ clase = 'boton-cta', type = 'button', children, ...props }) {
  return <button type={type} className={clase} {...props}>{children}</button>
}

export default Boton
