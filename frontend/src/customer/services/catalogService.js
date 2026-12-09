import mockCatalogAdapter from './mockCatalogAdapter'
import httpCatalogAdapter from './httpCatalogAdapter'

const dataSource = (import.meta.env.VITE_DATA_SOURCE || 'mock').trim().toLowerCase()
const adapter = dataSource === 'api' ? httpCatalogAdapter : mockCatalogAdapter

const normalizeProductParams = (params = {}) => {
  const normalized = { ...params }
  if (normalized.gender) normalized.gender = String(normalized.gender).toUpperCase()
  if (normalized.bestSeller !== undefined) {
    normalized.bestSeller = normalized.bestSeller === true
      || normalized.bestSeller === 1
      || normalized.bestSeller === '1'
      || normalized.bestSeller === 'true'
  }
  if (!normalized.sort || normalized.sort === 'newest') delete normalized.sort
  return normalized
}

const withMasterDataDefaults = (params) => ({
  page: 0,
  size: 100,
  ...params,
})

export const productService = {
  getAll: (params) => adapter.getAll(normalizeProductParams(params)),
  getById: (id) => adapter.getById(id),
}

export const categoryService = {
  getAll: (params) => adapter.getCategories(withMasterDataDefaults(params)),
}

export const colorService = {
  getAll: (params) => adapter.getColors(withMasterDataDefaults(params)),
}

export const sizeService = {
  getAll: (params) => adapter.getSizes(withMasterDataDefaults(params)),
}

export { dataSource }
