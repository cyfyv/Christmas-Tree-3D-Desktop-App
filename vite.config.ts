import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron' // 1. 引入插件

export default defineConfig({
  plugins: [
    react(),
    // 2. 添加 Electron 插件配置
    electron({
      entry: 'electron/main.ts',
    }),
  ],
  // 3. 关键：将基础路径改为相对路径，否则打包后白屏
  base: './',
})