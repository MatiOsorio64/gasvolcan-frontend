function ImagenProducto({ src, alt, tamano = 150 }) {
  return <img src={src} alt={alt} width={tamano} height={tamano} />
}

export default ImagenProducto
