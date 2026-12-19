const mongoose = require('mongoose')

const bookScheme = new mongoose.Schema({
    name : String,
    auther : String,
    publishedYear : Number,
    gener : String
})

module.exports = mongoose.model('Book', bookScheme)