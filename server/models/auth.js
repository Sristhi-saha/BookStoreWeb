const mongoose = require('mongoose');

const auth = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports =  mongoose.model('user',auth);
