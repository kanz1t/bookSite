const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
    mode: 'development',
    entry: './scripts/slider.js',
    output: {
        filename: 'main.js'
    },
    optimization: {
        minimize: true,
        minimizer: [new TerserPlugin(),new CssMinimizerPlugin()],
    },
    plugins: [
        new CssMinimizerPlugin(),
        new TerserPlugin()
    ,]
};