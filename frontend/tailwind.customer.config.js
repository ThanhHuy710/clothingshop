import baseConfig from './tailwind.config.js'

export default {
  ...baseConfig,
  content: [
    './customer/**/*.{html,js,jsx}',
    './src/customer/**/*.{js,jsx}',
    './src/pages/public/**/*.{js,jsx}',
    './src/layouts/PublicLayout.jsx',
    './src/components/home/**/*.{js,jsx}',
    './src/components/product/**/*.{js,jsx}',
    './src/components/layout/**/*.{js,jsx}',
    './src/components/common/**/*.{js,jsx}',
    './src/components/ui/**/*.{js,jsx}',
    './src/config/contact.js',
  ],
}
