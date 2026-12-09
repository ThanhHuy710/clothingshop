import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AdminLayout from '../layouts/AdminLayout'
import AdminCategories from '../pages/admin/AdminCategories'
import AdminSizes from '../pages/admin/AdminSizes'
import AdminColors from '../pages/admin/AdminColors'
import AdminProducts from '../pages/admin/AdminProducts'
import AdminProductCreate from '../pages/admin/AdminProductCreate'
import AdminProductEdit from '../pages/admin/AdminProductEdit'
import AdminProductDetail from '../pages/admin/AdminProductDetail'
import AdminLoginPage from '../pages/admin/AdminLoginPage'
import ProtectedRoute from '../components/ProtectedRoute'
import NotFoundPage from '../pages/public/NotFoundPage'
import ScrollToTop from '../components/layout/ScrollToTop'

export default function AdminApp() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster position="top-right" />
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminProducts />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="sizes" element={<AdminSizes />} />
            <Route path="colors" element={<AdminColors />} />
            <Route path="products/new" element={<AdminProductCreate />} />
            <Route path="products/:id" element={<AdminProductDetail />} />
            <Route path="products/:id/edit" element={<AdminProductEdit />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
