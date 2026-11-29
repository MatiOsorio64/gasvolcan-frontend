import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import ProductoService from '../services/ProductoService'
import { useAuth } from './AuthContext'
import imagenGenerica from '../assets/img/generico.svg'
import img5 from '../assets/img/abastible.jpg'
import img11 from '../assets/img/abastible11kg.jpg'
import img15 from '../assets/img/abstible15kg.jpg'
import imgRegulador from '../assets/img/regulador_gas.jpg'
import imgManguera from '../assets/img/manguera_gas_1_5.jpg'

const ProductosContext = createContext(null)

// La base de datos no guarda imágenes: se asignan según el producto.
const imagenDe = (p) => {
  const nombre = (p.nombre || '').toLowerCase()
  if (nombre.includes('regulador')) return imgRegulador
  if (nombre.includes('manguera')) return imgManguera
  if (p.categoria === 'Cilindro') {
    if (/\b5\s*kg/.test(nombre) || p.capacidad === '5 kg') return img5
    if (/\b11\s*kg/.test(nombre) || p.capacidad === '11 kg') return img11
    if (/\b15\s*kg/.test(nombre) || p.capacidad === '15 kg') return img15
  }
  return imagenGenerica
}

// El id se maneja como texto para que coincida con los parámetros de la URL.
const normalizar = (p) => ({ ...p, id: String(p.id), imagen: imagenDe(p) })

export function ProductosProvider({ children }) {
  const { usuario } = useAuth()
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargar = useCallback(async () => {
    // La API exige token: sin sesión no se pide el catálogo.
    if (!localStorage.getItem('gv_sesion')) {
      setProductos([])
      setCargando(false)
      return
    }
    try {
      const lista = await ProductoService.getAllProductos()
      setProductos(lista.map(normalizar))
      setError('')
    } catch {
      setError('No se pudo cargar el catálogo. ¿Está encendido el backend?')
    } finally {
      setCargando(false)
    }
  }, [])

  // Se vuelve a pedir el catálogo cuando cambia la sesión (login / logout).
  useEffect(() => {
    const t = setTimeout(cargar, 0)
    return () => clearTimeout(t)
  }, [cargar, usuario?.token])

  const crear = async (datos) => {
    const nuevo = normalizar(await ProductoService.createProducto(datos))
    setProductos((prev) => [...prev, nuevo])
    return nuevo
  }

  const actualizar = async (id, datos) => {
    const editado = normalizar(await ProductoService.updateProducto(id, datos))
    setProductos((prev) => prev.map((p) => (p.id === String(id) ? editado : p)))
    return editado
  }

  const eliminar = async (id) => {
    await ProductoService.deleteProducto(id)
    setProductos((prev) => prev.filter((p) => p.id !== String(id)))
  }

  const buscarPorId = (id) => productos.find((p) => p.id === String(id))

  return (
      <ProductosContext.Provider value={{ productos, cargando, error, recargar: cargar, crear, actualizar, eliminar, buscarPorId }}>
        {children}
      </ProductosContext.Provider>
  )
}

export const useProductos = () => useContext(ProductosContext)