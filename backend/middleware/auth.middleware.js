const userModel = require("../models/user.model")
const captainModel = require("../models/captain.model")
const jwt = require('jsonwebtoken');
const blackListTokenModel = require("../models/blackListToken.model")

async function authUser(req,res,next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if (!token) {
        return res.status(401).json({
            messsage : "Unauthorized"
        })
    }

    const isBlackListed = await blackListTokenModel.findOne({token : token})

    if (isBlackListed){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET) 
        const user = await userModel.findById(decoded._id)
        req.user = user
        return next()
    }catch(err){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }
}

async function authCaptain(req,res,next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    if (!token){
        return res.status(401).json({
            messsage : "Unauthorized"
        })
    }

    const isBlackListed = await blackListTokenModel.findOne({token : token})

    if (isBlackListed){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const captain = await captainModel.findById(decoded._id)

        req.captain = captain
        return next()
    }catch(err){
        res.status(401).json({
            message : "Unauthorized "
        })
    }
}

module.exports = {
    authUser,
    authCaptain
}