const path = require('path');
const merge = require('webpack-merge');
const commonConfig = require('./webpack.common');

const config = merge(commonConfig, {
    devServer: {
        host: "0.0.0.0",
        publicPath: "/dist/",
        disableHostCheck: true,
        port: 3000,
        hot: false,
        hotOnly: false,
        https: false,
        compress: true,
        historyApiFallback: true
    },
    devtool: 'inline-cheap-module-source-map',
    watch: true,
    watchOptions: {
        poll: 1000,
        ignored: "/node_modules/"
    },
    output: {
        publicPath: "http://127.0.0.1/dist/",
        path: path.resolve(__dirname, 'dist'),
        filename: 'index.js'
    }
});

module.exports = config;