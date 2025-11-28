import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import viteCompression from 'vite-plugin-compression';
import { visualizer } from "rollup-plugin-visualizer";
// https://vite.dev/config/
export default defineConfig({
  build:{
    chunkSizeWarningLimit: 1024 * 1024, // 警告单个生成块(chunk)或文件大小超过限制时的默认阈值（以字节为单位）
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue',],
          echarts: ['echarts'],
          '@kjgl77/datav-vue3': ['@kjgl77/datav-vue3'],
        }
      }
    }
  },
  plugins: [
    vue(),
    viteCompression({
      verbose: true, // 默认即可
      disable: false, // 开启压缩(不禁用)，默认即可
      deleteOriginFile: false, // 删除源文件
      threshold: 1025 * 50, // 体积大于10k才进行压缩
      algorithm: 'gzip', // 算法
      ext: '.gz' // 生成的文件名后缀
    }),
    viteCompression({
      // verbose: true, // 默认即可
      // disable: false, // 开启压缩(不禁用)，默认即可
      // deleteOriginFile: false, // 删除源文件
      // threshold: 10240, // 体积大于10k才进行压缩
      algorithm: 'brotliCompress', // 算法
      ext: '.br' // 生成的文件名后缀
    }),
    visualizer({open: true})
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `$injectedColor: orange;`,
      },
    }
  }
})