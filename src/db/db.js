const mongoose = require("mongoose")




async function connectDB() {
    
    await mongoose.connect("mongodb+srv://Honey-Singh:xNjW-wC2jNZEXbV@honey-firstcluster.whbfccg.mongodb.net/harry")//conencts the data base to the server
    console.log("connected to data base");
}

module.exports = connectDB