  require("dotenv").config()
  
const mongoose = require("mongoose");

async function dbconnection(){
    await mongoose.connect(`mongodb+srv://${process.env.USER}:${process.env.PASSWORD}@${process.env.CLUSTER}.uefuixc.mongodb.net/${process.env.DB}?retryWrites=true&w=majority&appName=${process.env.CLUSTER}`)

    
}
    
    
module.exports = {
     dbconnection
}
