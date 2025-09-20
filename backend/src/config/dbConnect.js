const mongoose = require('mongoose')

const DBconnect = async ()=>{
    try{
        await mongoose.connect(process.env.DB)
        console.log("MongoDb connect successfully 🚀🚀")
    }
    catch(err){
        console.log("DB error: ", err)
    }
}

module.exports = {DBconnect}