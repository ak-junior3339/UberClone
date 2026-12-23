const mapsService = require('../services/maps.service')
const {validationResult} = require("express-validator")

module.exports.getCoordinates = async (req,res,next) =>{
    const errors = validationResult(req)
    if (!errors.isEmpty()){
        return res.status(400).json({error : errors.array()})
    }

    const {address} = req.query;
    try{
        const coordinates = await mapsService.getAddressCoordinate(address);
        res.status(200).json(coordinates);
    }catch(error){
        res.status(404).json({
            message:"Coordinates Not Found"
        })
    }
}
module.exports.getDistanceTime = async (req,res,next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()){
        return res.status(400).json({error : errors.array()})
    }
    try{
        const {origin,destination} = req.query
        const distanceTime = await mapsService.getDistanceTime(origin,destination)
        res.status(200).json(distanceTime);
    }catch(error){
        res.status(404).json({
            message:"Internal Server Error."
        })
    }
}

module.exports.getSuggetions = async (req,res,next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()){
        return res.status(400).json({error : errors.array()})
    }

    try{
        const{input} = req.query
        const suggetions = await mapsService.getAutoCompleteSuggestions(input)
        res.status(200).json(suggetions);
    }catch(error){
        res.status(404).json({
            message:"Internal Server Error"
        })
    }
}