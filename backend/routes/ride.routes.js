const express = require("express");
const router = express.Router();
const {body} = require("express-validator")
const rideController = require("../controller/ride.controller")
const authMiddleware = require("../middleware/auth.middleware")
const {query} = require('express-validator')


router.post('/create',
    authMiddleware.authUser,
    body('pickup').isString().isLength({min:3}),
    body('destination').isString().isLength({min:3}),
    body('vehicleType').isString().isIn(['auto','car','moto']).withMessage("Invaid Vehicle Type"),
    rideController.createRide
)

router.get('/get-fare',
    authMiddleware.authUser,
    query('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
    query('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
    rideController.getFare
)

router.post('/confirm',
    authMiddleware.authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.confirmRide
)

router.get('/start-ride',
    authMiddleware.authCaptain,
    query('rideId').isMongoId().withMessage("Enter valid ride ID"),
    query('otp').isString().isLength({min:6,max:6}).withMessage("Enter valid ride ID "),
    rideController.startRide
)

router.get('/end-ride',
    authMiddleware.authCaptain,
    query('rideId').isMongoId().withMessage("Enter valid ride ID"), 
    rideController.endRide
)
module.exports = router