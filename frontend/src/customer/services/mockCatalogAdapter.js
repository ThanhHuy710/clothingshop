import { mockCatalogData } from '../data/mockCatalog.js'

const asNumber = (value, fallback = null) => {
  if (value === undefined || value === null || value === '') return fallback
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const asBoolean = (value) => value === true || value === 'true' || value === 1 || value === '1'

const normalizeGender = (gender) => {
  if (!gender) return null
  const value = String(gender).trim().toUpperCase()
  if (value === 'MALE' || value === 'FEMALE' || value === 'UNISEX') return value
  return value
}

const getProductPrice = (product) => Math.min(...product.variants.map((variant) => Number(variant.price)))

const pageResult = (items, params = {}) => {
  const page = Math.max(0, asNumber(params.page, 0))
  const size = Math.max(1, asNumber(params.size, 12))
  const totalElements = items.length
  const totalPages = totalElements === 0 ? 0 : Math.ceil(totalElements / size)
  const start = page * size

  return {
    content: items.slice(start, start + size),
    page,
    size,
    totalElements,
    totalPages,
    first: page === 0,
    last: totalPages === 0 || page >= totalPages - 1,
  }
}

const filterProducts = (params = {}) => {
  const name = params.name == null ? '' : String(params.name).trim().toLocaleLowerCase('vi-VN')
  const categoryId = asNumber(params.categoryId)
  const colorId = asNumber(params.colorId)
  const sizeId = asNumber(params.sizeId)
  const minPrice = asNumber(params.minPrice)
  const maxPrice = asNumber(params.maxPrice)
  const gender = normalizeGender(params.gender)
  const bestSeller = params.bestSeller == null || params.bestSeller === '' ? null : asBoolean(params.bestSeller)

  const filtered = mockCatalogData.products.filter((product) => {
    const productName = product.name.toLocaleLowerCase('vi-VN')
    const productCode = product.productCode.toLocaleLowerCase('vi-VN')
    const productPrice = getProductPrice(product)
    const hasPriceMatch = product.variants.some((variant) => {
      const price = Number(variant.price)
      return (minPrice === null || price >= minPrice) && (maxPrice === null || price <= maxPrice)
    })

    return (!name || productName.includes(name) || productCode.includes(name))
      && (categoryId === null || product.categoryId === categoryId)
      && (!gender || product.gender === gender)
      && (colorId === null || product.variants.some((variant) => variant.colorId === colorId))
      && (sizeId === null || product.variants.some((variant) => variant.sizeId === sizeId))
      && (minPrice === null && maxPrice === null ? true : hasPriceMatch)
      && (bestSeller === null || product.bestSeller === bestSeller)
      && Number.isFinite(productPrice)
  })

  const sort = params.sort ? String(params.sort).toUpperCase() : ''
  return filtered.sort((left, right) => {
    if (sort === 'OLDEST') return left.createdAt.localeCompare(right.createdAt)
    if (sort === 'PRICE_ASC') return getProductPrice(left) - getProductPrice(right)
    if (sort === 'PRICE_DESC') return getProductPrice(right) - getProductPrice(left)
    return right.createdAt.localeCompare(left.createdAt)
  })
}

const missingProductError = (id) => {
  const error = new Error('Product not found')
  error.response = {
    status: 404,
    data: {
      status: 404,
      message: 'Product not found',
      timestamp: new Date().toISOString(),
    },
  }
  error.status = 404
  error.code = 'PRODUCT_NOT_FOUND'
  error.productId = id
  return error
}

const mockCatalogAdapter = {
  getAll: async (params = {}) => pageResult(filterProducts(params), params),

  getById: async (id) => {
    const product = mockCatalogData.products.find((item) => String(item.id) === String(id))
    if (!product) throw missingProductError(id)
    return product
  },

  getCategories: async (params = {}) => pageResult(mockCatalogData.categories, params),
  getColors: async (params = {}) => pageResult(mockCatalogData.colors, params),
  getSizes: async (params = {}) => pageResult(mockCatalogData.sizes, params),
}

export default mockCatalogAdapter
