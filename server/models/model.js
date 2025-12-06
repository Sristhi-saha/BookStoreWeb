const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        require:[true,"Book title is required"],
        trim:true,
        maxLength:[100,"Book title cannt be more than 100 characters"]
    },
    url:{
        type:String,
        require:[true,"url is important for store a book"]
    },
    author:{
        type:String,
        require:[true,"author name is required"],
        trim:true
    },
    year:{
        type:String,
        require:[true,"publication year is required"],
        min:[1000,'year must be atleast 1000'],
        max:[new Date().getFullYear,'year cannot be in future because we add book now']
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})


module.exports = mongoose.model("Books",bookSchema);