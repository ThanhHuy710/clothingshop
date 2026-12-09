import baseConfig from './tailwind.config.js'

export default {
  ...baseConfig,
  content: [
    './admin/**/*.{html,js,jsx}',
    './src/admin/**/*.{js,jsx}',
    './src/pages/admin/**/*.{js,jsx}',
    './src/layouts/AdminLayout.jsx',
    './src/components/admin/**/*.{js,jsx}',
    './src/components/ui/**/*.{js,jsx}',
    './src/components/ProtectedRoute.jsx',
    './src/stores/authStore.js',
  ],
}
