const { validationResult } = require("express-validator")
const captainModel = require("../models/captain.model")
const captainService = require("../services/captain.service")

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
            message : "Captain Already Exsists"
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

module.exports = {registerCaptain}