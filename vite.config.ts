import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {
    alias:{
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    proxy:{
      '/api': {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      }
    }
  },
  build: {
    //说明：这里**故意不手工配置 manualChunks**。
    //尝试过把 react / @mui+@emotion 单独拆成 vendor chunk，但 @mui 内部模块之间存在
    //循环引用，手工切分会把它和依赖的 chunk 割裂，运行时报
    //"Cannot access 'X' before initialization"（TDZ）。交给 Rollup 自动分配即可：
    //路由级懒加载已经让每个页面各自成块，公共依赖也会被自动提取成共享 chunk 并长期缓存。
    chunkSizeWarningLimit: 700,
  },
})
