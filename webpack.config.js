const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  entry: "./christmas-shop/src/js/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "christmas-shop/dist"),
    clean: true,
  },
  mode: "development",
  devtool: "source-map",
  module: {
    rules: [
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
        test: /\.(s[ac]ss|css)$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/[name][ext]",
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./christmas-shop/index.html",
      filename: "index.html",
    }),
    new HtmlWebpackPlugin({
      template: "./christmas-shop/gifts.html",
      filename: "gifts.html",
    }),
    new MiniCssExtractPlugin({
      filename: "style.css",
    }),
  ],

  devServer: {
    static: {
      directory: path.join(__dirname, "christmas-shop/dist"),
    },
    port: 8080,
    open: true,
  },
};
