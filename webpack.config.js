const path = require('path');

module.exports = {
    entry: './src/index.js',
    devServer: {
        static: './dist',
        hot: true
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader"
                }
            }
        ]
    },
    resolve: {
        // pixi.js 4 imports these Node modules, which webpack 5 no longer polyfills
        fallback: {
            path: require.resolve('path-browserify'),
            url: require.resolve('url/')
        }
    },
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist')
    },
    mode: 'development'
};
