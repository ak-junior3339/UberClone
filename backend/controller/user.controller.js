const { validationResult } = require("express-validator")
const userModel = require("../models/user.model")
const userService = require("../services/user.service")
const blackListTokenModel = require("../models/blackListToken.model")

async function registerUser(req,res){
    const error = validationResult(req)
    if(!error.isEmpty()){
        return res.status(400).json({ errors: error.array() })
    }
    
    const {fullname,email,password} = req.body
    const isAlreadyExsists = await userModel.findOne({email})
    if(isAlreadyExsists){
        return res.status(400).json({
            message : "User Already Exsists"
        })
    }

    const hashedPass = await userModel.hashPassword(password)

    const user = await userService.createUser({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashedPass
    })

    const token = user.generateAuthToken()

    res.cookie("token",token)

    res.status(201).json({
        message : "User Regestration Succesfull",
        token,
        user
    })

}

async function logInUser(req,res){
    const error = validationResult(req)
    if(!error.isEmpty()){
        return res.status(400).json({ errors: error.array() })
    }
    const {email , password} = req.body
    const user = await userModel.findOne({ email }).select('+password')
    if(!user){
        return res.status(401).json({
            message : "Unauthorized, User Dosen't Exsists"
        })
    }
    const isValidUser = await user.comparePassword(password)

    if(!isValidUser){
        return res.status(401).json({
            message : "Unauthorzed, Invalid Credentials"
        })
    }

    const token = user.generateAuthToken()
    res.cookie("token",token)
    res.status(200).json({
        message : "Login Succesful",
        token : token
    })
}

async function getUserProfile(req,res){
    return res.status(200).json({
        message : "Fetch Succesful",
        user : req.user
    })
}

async function logoutUser(req,res){
    const token = req.cookies.token || req.headers.authorization.split(' ')[ 1 ]

    await blackListTokenModel.create({
        token
    })

    res.clearCookie('token')

    res.status(200).json({
        message : "Logout Successful"
    })
}

module.exports = {
    registerUser,
    logInUser,
    getUserProfile,
    logoutUser
}