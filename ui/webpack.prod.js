const webpack = require('webpack');
const merge = require('webpack-merge');
const commonConfig = require('./webpack.common');

const config = merge(commonConfig, {
    plugins: [
        new webpack.optimize.UglifyJsPlugin()
    ]
});

module.exports = config;