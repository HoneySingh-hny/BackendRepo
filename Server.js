const app = require("./src/app.js")
const connectBD =require("./src/db/db")


app.listen(3000 ,()=>{
console.log("server is running");
connectBD()
})