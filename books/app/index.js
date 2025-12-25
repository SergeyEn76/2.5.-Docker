const express = require('express');
const error404 = require('./middleware/err-404');
const logger   = require('./middleware/logger');
const booksRouter = require('./routes/books');
const indexRouter = require('./routes/index');


const app = express();

app.use(logger);
app.use(express.json());
app.use(error404);
app.use('/', indexRouter)
app.use('/book', booksRouter)
app.set('view engine', 'ejs');

const PORT = process.env.PORT || 3000;
app.listen(PORT);