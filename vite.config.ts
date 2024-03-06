import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './src'),
      // TODO:LR - figure out if we can use these 'shorthand' aliases.
      // '~/atoms': path.resolve(__dirname, './src/presentation/atoms'),
      // '~/molecules': path.resolve(__dirname, './src/presentation/molecules'),
      // '~/organisms': path.resolve(__dirname, './src/presentation/organisms'),
      // '~/layouts': path.resolve(__dirname, './src/presentation/layouts'),
      // '~/pages': path.resolve(__dirname, './src/presentation/pages/*'),
    },
  },
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: ['@import "./src/styles/mixins.scss";'],
      },
    },
  },
})
