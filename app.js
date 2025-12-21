require('dotenv').config();

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const hbs = require('hbs');

// Load API database connection + models FIRST (register schemas here)
require('./app_api/models/db');

// Passport must be loaded AFTER models are registered
const passport = require('passport');
require('./app_api/config/passport');

// MVC router (customer-facing)
const indexRouter = require('./app_server/routes/index');

// Load API router (declare once)
const apiRouter = require('./app_api/routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// Handlebars (hbs) setup
const viewsPath = path.join(__dirname, 'app_server', 'views');
const partialsPath = path.join(viewsPath, 'partials');

app.set('views', viewsPath);
app.set('view engine', 'hbs');
hbs.registerPartials(partialsPath);

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(passport.initialize());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// MVC routes (ALL customer pages handled in indexRouter)
app.use('/', indexRouter);

// CORS headers for API (Authorization header for JWT)
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// API routes
app.use('/api', apiRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});

module.exports = app;