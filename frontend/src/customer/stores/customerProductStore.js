import { create } from 'zustand'
import { productService } from '../services/catalogService'

export const useCustomerProductStore = create((set) => ({
  products: [],
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  isLoading: false,
  error: null,

  fetchProducts: async (params) => {
    set({ isLoading: true, error: null })
    try {
      const data = await productService.getAll(params)
      set({
        products: data.content,
        totalPages: data.totalPages,
        totalElements: data.totalElements,
        currentPage: data.page,
        isLoading: false,
      })
    } catch (error) {
      set({
        products: [],
        totalPages: 0,
        totalElements: 0,
        currentPage: 0,
        isLoading: false,
        error: error.response?.data?.message || error.message || 'Không thể tải sản phẩm.',
      })
    }
  },
}))
