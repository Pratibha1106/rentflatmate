const express = require('express');
const cookieParser = require('cookie-parser');
const morganLike = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    // eslint-disable-next-line no-console
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`);
  });
  next();
};

const { applySecurityMiddleware } = require('./middlewares/securityMiddleware');
const { notFoundHandler, errorHandler } = require('./middlewares/errorMiddleware');
const routes = require('./routes');

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morganLike);

applySecurityMiddleware(app);

app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
