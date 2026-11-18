const express = require('express');

const { getBooks, createBooks, updateBook, deleteBooks } = require('./bookController');

const routes = express.Router();

routes.get('/books', getBooks)
routes.post('/create', createBooks)
routes.put('/update/:id', updateBook)
routes.delete('/delete/:id', deleteBooks)


module.exports = routes;



