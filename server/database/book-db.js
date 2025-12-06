const mongoose = require('mongoose');
const connectedDb = async ()=>{
    try{
        await mongoose.connect('mongodb+srv://shyamalsaha558_db_user:2006@cluster0.z7ocrki.mongodb.net/');
        console.log('connection successfully');
    }catch(e){
        console.log('mongodb failed to to connect',e);
        process.exit(1);    
    }
}

module.exports = connectedDb;