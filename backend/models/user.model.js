const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    fullname : {
        firstname : {
            type : String,
            required : true,
            minlength : [3,"Name should me minimum 3 charecter long"]
        },
        lastname : {
            type : String,
            minlength : [3,"Name should me minimum 3 charecter long"]
        }
    },
    email : {
        type : String ,
        required : true,
        unique : true,
        minlength : [5,"email should me minimum 5 charecters"]
    },
    password : {
        type : String,
        required : true,
        select : false
    },
    socketID : {
        type : String
    }
})

userSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({_id : this._id},process.env.JWT_SECRET,{expiresIn : '24h'})
    return token
}

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password)
}

userSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,13)
}

const userModel = mongoose.model("user",userSchema)

module.exports = userModel