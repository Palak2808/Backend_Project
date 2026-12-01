// require('dotenv').config() // Load environment variables from .env file
import dotenv from "dotenv"
import connectDB from "./db/index.js"
import app from "./app.js"

dotenv.config({
    path:"/.env"
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running on port ${process.env.PORT || 8000}`)
    })
})
.catch((err)=>{
    console.log("Connection failed:", err)
})
































// ;(async()=>{
//     try{
//        await mongoose.connect(`${process.env.MORNGODB_URI}/${DB_NAME}`)
//     }catch(err){
//         console.error("Error connecting to MongoDB:", err)
//         throw err
//     }
// })() // IIFE (Immediately Invoked Function Expression) to connect to the database