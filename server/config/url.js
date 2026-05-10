const isDev = process.env.NODE_ENV === 'development'

module.exports = {
  apiJuejin: 'https://api.juejin.cn/',
  baseUrl: 'https://juejin.im',
  webUrl: isDev ? 'http://localhost:5020' : 'https://juejin.im'
}