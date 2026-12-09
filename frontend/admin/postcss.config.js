import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import tailwindConfig from '../tailwind.admin.config.js'

export default {
  plugins: [
    tailwindcss(tailwindConfig),
    autoprefixer(),
  ],
}
