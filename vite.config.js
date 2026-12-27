import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   base: import.meta.env.VITE_BASE_URL,
//   plugins: [react()],
// })

export default defineConfig(({ command }) => {
  return {
    base: command === 'serve' ? '/' : '/ellie-website/',
    plugins: [react()],
  };
});
