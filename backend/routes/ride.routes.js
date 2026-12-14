const express = require("express");
const router = express.Router();
const {body} = require("express-validator")
const rideController = require("../controller/ride.controller")
const authMiddleware = require("../middleware/auth.middleware")


router.post('/create',
    authMiddleware.authUser,
    body('pickup').isString().isLength({min:3}),
    body('destination').isString().isLength({min:3}),
    body('vehicleType').isString().isIn(['auto','car','moto']).withMessage("Invaid Vehicle Type"),
    rideController.createRide
)


module.exports = router