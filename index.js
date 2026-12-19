import express from "express"
import {connectDB} from "./DB.js"
import router from "./routes/productRoutes.js"
import cors from "cors"

const app=express()
app.use(express.json())
connectDB()
app.use(cors())

app.use("/api",router)
app.listen(5000,()=>{
    console.log(" my express application running on 5000",)
})