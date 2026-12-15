require("dotenv").config()
const http = require("http")
const app = require("./app")
const {intializeSocket} = require("./socket")
const port = process.env.PORT || 3000

const server = http.createServer(app)
intializeSocket(server)
server.listen(port,()=>{
    console.log(`Server Listening at port ${port}`)
})