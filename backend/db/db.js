const mongoose = require("mongoose")

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Connected To Database Succesfuly")
    }
    catch(err){
        console.log("Cannot connect To Database Succesfuly")
    }
}

module.exports = connectDB
