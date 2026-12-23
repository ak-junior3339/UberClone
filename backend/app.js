// cmplete
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const connectDB= require("./db/db")
const userRoutes = require("./routes/user.routes")
const captainRoutes = require("./routes/captain.routes")
const mapsRoutes = require("./routes/maps.routes")
const rideRoutes = require("./routes/ride.routes")

const app = express()
connectDB()

app.use(express.json())
app.use(cookieParser())
app.use(cors())
app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.send("Hello World")
})
app.use("/user",userRoutes)
app.use('/captain',captainRoutes)
app.use('/maps',mapsRoutes)
app.use('/rides',rideRoutes)

module.exports = app



