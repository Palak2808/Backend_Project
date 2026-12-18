import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express();

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
})) //configure cors middleware to allow cross-origin requests

app.use(express.json({
    limit:"10kb"
})) //parse incoming JSON requests

app.use(express.urlencoded({
    extended:true
}))

app.use(express.static("public")) //for static files like images, favicon etc.
app.use(cookieParser()) //parse cookies

//routes
import userRouter from "./routes/user.routes.js"

//routes declaration
app.use("/api/v1/users", userRouter) //http://localhost:8000/api/v1/users/register

export default app;