import api from './api'

const ProductoService = {
  getAllProductos: () =>
    api.get('/productos').then((res) => {
      const embebido = res.data?._embedded
      return embebido ? Object.values(embebido)[0] : []
    }),
  createProducto: (producto) => api.post('/productos', producto).then((res) => res.data),
  updateProducto: (id, producto) => api.put(`/productos/${id}`, producto).then((res) => res.data),
  deleteProducto: (id) => api.delete(`/productos/${id}`),
}

export default ProductoService
