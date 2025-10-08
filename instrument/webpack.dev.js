const path = require('path');
const merge = require('webpack-merge');
const commonConfig = require('./webpack.common');

const config = merge(commonConfig, {
    // mode: 'development',
    devServer: {
        host: "0.0.0.0",
        publicPath: "http://instrument.whaleanalytics.com/dist/",
        disableHostCheck: true,
        port: 3000,
        compress: true
    },
    watch: true,
    watchOptions: {
        poll: 1000,
        ignored: "/node_modules/"
    },
    output: {
        publicPath: "http://instrument.whaleanalytics.com/dist/",
        path: path.resolve(__dirname, 'dist'),
        filename: 'index.js'
    }
});

module.exports = config;