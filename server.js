const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.use('/proxy', createProxyMiddleware({
  router: (req) => req.query.url,
  changeOrigin: true,
  followRedirects: true,
}));

app.listen(process.env.PORT || 3000);
