module.exports = function (/* ctx */) {
  return {
    css: ['app.scss'],
    extras: ['roboto-font', 'material-icons'],
    build: {
      publicPath: '/moving/',
      vueRouterMode: 'hash',
      target: { browser: ['es2019'], node: 'node18' }
    },
    devServer: { open: true },
    framework: { config: {}, plugins: [] },
    animations: 'all',
    ssr: { pwa: false },
    pwa: { workboxPluginMode: 'GenerateSW' },
    cordova: {},
    capacitor: {},
    electron: {}
  }
}