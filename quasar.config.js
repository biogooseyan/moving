const { defineConfig } = require('#q-app/wrappers')

module.exports = defineConfig(() => ({
  css: ['app.scss'],
  extras: ['roboto-font', 'material-icons'],
  build: { target: { browser: ['es2019'], node: 'node18' }, vueRouterMode: 'history' },
  devServer: { open: true },
  framework: { config: {}, plugins: [] },
  animations: 'all',
  ssr: { pwa: false },
  pwa: { workboxPluginMode: 'GenerateSW' },
  cordova: {},
  capacitor: {},
  electron: {}
}))
