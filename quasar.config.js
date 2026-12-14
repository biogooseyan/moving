module.exports = function (/* ctx */) {
  return {
    css: ['app.scss'],
    extras: ['roboto-font', 'material-icons'],
    build: {
      vueRouterMode: 'hash',
      publicPath: '/moving/',
      target: { browser: ['es2019'], node: 'node18' }, vueRouterMode: 'history'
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