import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext(null)

const leerPedidos = () => {
  try { return JSON.parse(localStorage.getItem('pedidos')) || {} } catch { return {} }
}

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([])
  const [pedidos, setPedidos] = useState(leerPedidos) 
  const agregar = (producto, cantidad = 1) =>
    setItems((prev) => {
      const existe = prev.find((i) => i.id === producto.id)
      if (existe) return prev.map((i) => (i.id === producto.id ? { ...i, cantidad: i.cantidad + cantidad } : i))
      return [...prev, { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad }]
    })

  const quitar = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const cambiarCantidad = (id, cantidad) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, cantidad: Math.max(1, cantidad) } : i)))
  const vaciar = () => setItems([])

  const totalItems = items.reduce((s, i) => s + i.cantidad, 0)
  const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0)
  const cantidadDe = (id) => items.find((i) => i.id === id)?.cantidad || 0


const confirmarPedido = (envio = {}) => {

  let codigo
  do {
    codigo = 'VOLCAN-' + Math.floor(1000 + Math.random() * 9000)
  } while (pedidos[codigo])

  const nuevos = { ...pedidos, [codigo]: { productos: items, total, envio, fecha: new Date().toISOString() } }
  localStorage.setItem('pedidos', JSON.stringify(nuevos))
  localStorage.setItem('ultimoPedido', codigo)
  setPedidos(nuevos)
  setItems([])

  navigator.clipboard?.writeText(codigo).catch(() => {})

  return codigo
}
  const buscarPedido = (codigo) => pedidos[codigo.trim().toUpperCase()] || null

  return (
    <CarritoContext.Provider value={{ items, agregar, quitar, cambiarCantidad, vaciar, totalItems, total, cantidadDe, confirmarPedido, buscarPedido }}>
      {children}
    </CarritoContext.Provider>
  )
}

export const useCarrito = () => useContext(CarritoContext)
