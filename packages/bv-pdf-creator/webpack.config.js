const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const webpack = require('webpack')
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin')
const ProgressBarPlugin = require("progress-bar-webpack-plugin");
const chalk = require("chalk")
const packageJson = require("./package.json")
const isProduction = process.env.NODE_ENV === 'production'
const uberDrivers = require('./public/UberDrives.json')

module.exports = {
  mode: isProduction ? 'production' : 'development',
  entry: {
    app: "./src/main.tsx",
  },
  devtool: isProduction ? 'source-map' : 'inline-source-map',
  output: {
    clean: true,
    path: path.resolve(__dirname, 'dist', "web"),
    filename: '[name].[contenthash:8].js',
    library: `${packageJson.name}-[name]`,
    libraryTarget: 'umd',
    globalObject: 'window',
    publicPath: 'http://localhost:3001/'
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: true,
            happyPackMode: true,
          }
        }
      },
      {
        test: /\.module\.less$/,
        use: [
          isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
          {
            loader: 'css-loader',
            options: {
              importLoaders: 1,
              modules: {
                localIdentName: isProduction ? '[local]_[hash:base64:5]' : '[local]_[hash:base64:5]'
              }
            }
          },
          'less-loader'
        ]
      },
      {
        test: /\.less$/,
        exclude: /\.module\.less$/,
        use: [isProduction ? MiniCssExtractPlugin.loader : 'style-loader', {
          loader: 'css-loader',
          options: {
            importLoaders: 1
          }
        }, 'less-loader']
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: [isProduction ? MiniCssExtractPlugin.loader : 'style-loader', 'css-loader']
      },
      {
        test: /\.module\.css$/,
        use: [
          isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: isProduction ? '[local]_[hash:base64:5]' : '[local]_[hash:base64:5]'
              }
            }
          }
        ]
      },
      {
        test: /\.ssjson$/,
        type: 'json'
      }
    ]
  },
  plugins: [
    new ProgressBarPlugin({
      format: `${chalk.green("Building")} [:bar] ${chalk.green(":percent")} (:elapsed seconds)`,
      clear: true,
      width: 30,
      complete: chalk.green.bold("█"),
      incomplete: chalk.green.bold("░"),
    }),
    new ForkTsCheckerWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: './index.html'
    }),
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
    }),
    isProduction && new MiniCssExtractPlugin({
      filename: 'css/[name].[contenthash:8].css',
      chunkFilename: 'css/[name].[contenthash:8].css'
    }),
  ].filter(Boolean),
  devServer: {
    port: 3001,
    hot: true,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    setupMiddlewares: (middlewares, devServer) => {
      // 拦截 API 请求
      devServer.app.get('/api/reportData', (req, res) => {
        setTimeout(() => {
          res.json(uberDrivers);
        }, 10000)
      });

      // 拦截所有请求进行日志记录
      devServer.app.use((req, res, next) => {
        console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
        next();
      });

      return middlewares;
    }
  },
  watchOptions: {
    ignored: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.git/**',
      '**/build/**',
      '**/*.test.tsx',
      '**/*.spec.tsx',
      '**/*.test.ts',
      '**/*.spec.ts',
      '**/@mf-types/**'
    ],
    aggregateTimeout: 300,
    poll: false
  }
}
