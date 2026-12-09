import customerApi from './apiCustomer'

const httpCatalogAdapter = {
  getAll: async (params) => (await customerApi.get('/products', { params })).data,
  getById: async (id) => (await customerApi.get(`/products/${id}`)).data,
  getCategories: async (params) => (await customerApi.get('/categories', { params })).data,
  getColors: async (params) => (await customerApi.get('/colors', { params })).data,
  getSizes: async (params) => (await customerApi.get('/sizes', { params })).data,
}

export default httpCatalogAdapter
