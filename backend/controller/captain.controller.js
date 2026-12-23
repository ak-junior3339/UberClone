const { validationResult } = require("express-validator")
const captainModel = require("../models/captain.model")
const captainService = require("../services/captain.service")
const blackListTokenModel = require("../models/blackListToken.model")

async function registerCaptain(req,res){
    const error = validationResult(req)
    if(!error.isEmpty()){
        return res.status(400).json({
            error : error.array()
        })
    }

    const {fullname,email,password,vehicle} = req.body

    const isCaptainAlreadyExsists = await captainModel.findOne({email})
    if(isCaptainAlreadyExsists){
        return res.status(400).json({
            message : "Captain Already Exsists."
        })
    }
    const hashedPassword = await captainModel.hashPassword(password)

    const captain = await captainService.createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashedPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })

    const token = captain.generateAuthToken()

    res.cookie("token",token)

    res.status(201).json({
        message : "Captain Regestration Succesful",
        token,
        captain
    })


}

async function loginCaptain(req,res){
    const error = validationResult(req)
    if(!error.isEmpty()){
        res.status(400).json({error : error.array()})
    }

    const {email,password} = req.body

    const captain = await captainModel.findOne({email}).select('+password')

    if(!captain){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    const isValidCaptain = await captain.comparePasswords(password)

    if(!isValidCaptain){
        return res.status(401).json({
            message : "Credentials Do not Match"
        })
    }

    const token = captain.generateAuthToken()

    res.cookie("token",token)

    res.status(200).json({
        message : "Login Succesful",
        token,
        captain
    })
}

async function captainProfile(req,res){
    return res.status(200).json({
        captain : req.captain
    })
}

async function logoutCaptain(req,res){
    const token = req.cookies.token || req.headers.authorization.split(' ')[ 1 ]

    await blackListTokenModel.create({
        token
    })

    res.clearCookie('token')

    res.status(200).json({
        message : "Logout Successful"
    })
}
module.exports = {registerCaptain,loginCaptain,captainProfile,logoutCaptain}