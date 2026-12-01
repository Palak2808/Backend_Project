// require('dotenv').config() // Load environment variables from .env file
import dotenv from "dotenv"
import connectDB from "./db/index.js"

dotenv.config({
    path:"/.env"
})

connectDB()
































// ;(async()=>{
//     try{
//        await mongoose.connect(`${process.env.MORNGODB_URI}/${DB_NAME}`)
//     }catch(err){
//         console.error("Error connecting to MongoDB:", err)
//         throw err
//     }
// })() // IIFE (Immediately Invoked Function Expression) to connect to the database