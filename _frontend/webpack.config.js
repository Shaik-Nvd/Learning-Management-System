const path = require('path');

module.exports = {
  entry: './src/index.js', // The entry point of your React app
  output: {
    path: path.resolve(__dirname, 'dist'), // The directory where bundled files will be placed
    filename: 'bundle.js', // The name of the bundled file
  },
  module: {
    rules: [
      {
        test: /\.js$/, // Apply the following rules to JavaScript files
        exclude: /node_modules/, // Exclude node_modules from being processed
        use: {
          loader: 'babel-loader', // Use Babel for transpiling ES6+ code
        },
      },
    ],
  },
  devServer: {
    contentBase: path.resolve(__dirname, 'dist'), // Serve files from the 'dist' directory
    port: 3000, // Port for the development server
  },
};

// module.exports = {
//     entry: './app/index.js',
//     output: {
//          path: path.join(__dirname, '/bundle'),
//          filename: 'index_bundle.js',
//          publicPath: '/'
//     },