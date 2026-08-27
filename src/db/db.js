const mongoose = require("mongoose")




async function connectDB() {
    
    await mongoose.connect("process.env.MONGO_URI")//conencts the data base to the server
    console.log("connected to data base");
}

module.exports = connectDB