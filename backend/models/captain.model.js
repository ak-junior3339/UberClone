const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const captainSchema = new mongoose.Schema({
    fullname : {
        firstname : {
            type : String,
            required : true,
            minlength : [3,"Firstname should be greater than 3 words"]
        },
        lastname : {
            type : String,
            minlength : [3,"Firstname should be greater than 3 words"]
        }
    },
    email : {
        type : String,
        required : true,
        minlength : [6,"eamil should be longer than 6 charecters"],
        unique : true
    },
    password : {
        type : String,
        required : true,
        select : false
    },
    socketID : {
        type : String
    },
    status : {
        type :String,
        enum : ['Active','Inactive'],
        default : 'Inactive'
    },
    vehicle : {
        color : {
            type : String,
            required : true,
            minlength : [3,"Color should be 3 charecters long"]
        },
        plate : {
            type : String,
            required : true,
            minlength : [3,"Plate must be at least 3 characters long"]
        },
        capacity : {
            type : Number,
            required : true,
            minlength : [1,'Capacity must be at least 1']
        },
        vehicleType : {
            type : String,
            required : true,
            enum : ['Car','MotorCycle','Auto']
        }
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // Always [longitude, latitude]
            default: [0, 0]
        }
    }
})

captainSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({ _id : this._id },process.env.JWT_SECRET,{expiresIn : '24h'})
    return token
}

captainSchema.methods.comparePasswords = async function(password){
    return await bcrypt.compare(password,this.password)
}

captainSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,13)
}

const captainModel = mongoose.model("captain",captainSchema)

module.exports = captainModel

