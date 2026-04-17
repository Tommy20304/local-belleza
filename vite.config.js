import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { quasar, transformAssetUrls } from '@quasar/vite-plugin'
import path from 'node:path' // Importa path

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue({
      template: { transformAssetUrls }
    }), 
    quasar({
      // Aquí indicas dónde está tu archivo de variables
      sassVariables: path.resolve(__dirname, 'src/quasar-variables.scss') 
    })
  ],
  css: {
    preprocessorOptions: {
      // Configuración para archivos .scss
      scss: {
        // El punto y coma al final de la ruta es CRUCIAL
        additionalData: `@import "${path.resolve(__dirname, 'src/quasar-variables.scss').replace(/\\/g, '/')}";`
      }
    }
  }
})
