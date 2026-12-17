const socketIo = require("socket.io")
const userModel = require("./models/user.model")
const captainModel = require("./models/captain.model")

let io;

function intializeSocket(server){
    io = socketIo(server,{
        cors: {
            origin:'*',
            methods:['GET','POST']
        }
    });

    io.on('connection',(socket)=>{
        console.log(`Client Connected : ${socket.id}`);

        socket.on('join',async (data)=>{
            if (!data || typeof data !== 'object') {
                console.error('Invalid join payload:', data);
                socket.emit('error', { message: 'Join requires userId and userType' });
                return;
            }

            const {userId,userType} = data
            if (!userId || !['user', 'captain'].includes(userType)) {
                console.error('Invalid join payload:', data);
                socket.emit('error', { message: 'Join requires a valid userId and userType' });
                return;
            }

            if (userType==='user'){
                await userModel.findByIdAndUpdate(userId,{socketID:socket.id})
                // console.log("User worked")
            }else if(userType==='captain'){
                await captainModel.findByIdAndUpdate(userId,{socketID:socket.id})
                // console.log("Captain worked")
            }
        });

        socket.on('update-location-captain', async (data) => {
            const { userId, location } = data;

            if (!location || location.ltd == null || location.lng == null) {
                return socket.emit('error', { message: "please pass a valid location" });
            }

            await captainModel.findByIdAndUpdate(userId, {
                location: {
                    type: 'Point',
                    coordinates: [location.lng, location.ltd]
                }
            });
        });

        socket.on('disconnect',()=>{
            console.log(`Client Disconnected : ${socket.id}`)
        });
    });
}

const sendMessageToSocketId = (socketId,messageObject)=>{
    // console.log(messageObject);
    if(io){
        io.to(socketId).emit(messageObject.event,messageObject.data)
    }else{
        console.log("Socket.io not initialized.")
    }

}

module.exports = {intializeSocket,sendMessageToSocketId}