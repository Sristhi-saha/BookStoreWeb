const express = require('express');//define express
require('dotenv').config();//config env what we write 
const connectToDb = require('./database/book-db');
const routes = require('./routes/book-routes');
const register = require('./routes/auth-routes');
const cors = require('cors')
const app = express();//create app

const port = process.env.PORT ; //take port from env
console.log("port is now be:",port) //console.log port
app.use(express.json()); //it use to construct it to json
app.use(cors())

app.get("/",(req,res)=>{
    res.end('server is runningg'); //run app
})


//connected with database
connectToDb()
app.use('/api/books',routes);
app.use('/api/users',register);
app.listen(port,()=>{
    console.log('server is running',port); //listen call
})