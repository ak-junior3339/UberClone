const userModel = require("../models/user.model")

async function createUser({firstname,lastname,email,password}){
    if(!firstname || !email || ! password){
        throw new Error("Please Enter all the fields");
    }
    const user = userModel.create({
        fullname : {
            firstname,
            lastname
        },
        email,
        password
    })

    return user
}

module.exports = {createUser}