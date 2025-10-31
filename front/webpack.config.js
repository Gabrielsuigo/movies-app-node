const path = require('path');

module.exports = {
  mode: 'development', // o 'production' si vas a hacer el build final
  entry: './scripts/index.js',
  output: {
    path: path.resolve(__dirname, 'carpetabundle'),
    filename: 'archivoapp.js',
  },
  devServer: {
    static: {
      directory: path.join(__dirname, '/'),
    },
    compress: true,
    port: 5173,
    open: true, // abre el navegador automáticamente
  },
};