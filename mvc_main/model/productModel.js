const mongoose = require('mongoose');

// Schema
const productSchema = mongoose.Schema({
    name:String,
    price:Number,
    category:String
})

// model
module.exports = mongoose.model("product",productSchema)
