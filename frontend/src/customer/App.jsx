import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import PublicLayout from '../layouts/PublicLayout'
import HomePage from '../pages/public/HomePage'
import CategoryListPage from '../pages/public/CategoryListPage'
import ProductListPage from '../pages/public/ProductListPage'
import ProductDetailPage from '../pages/public/ProductDetailPage'
import NotFoundPage from '../pages/public/NotFoundPage'
import ScrollToTop from '../components/layout/ScrollToTop'

export default function CustomerApp() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="categories" element={<CategoryListPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
