import express from "express";
import cors from "cors";
import  dotenv from "dotenv";
import {connectionToDB} from "./db/db";

dotenv.config()

connectionToDB()

const app = express()

app.use(cors())

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`server is connected to ${PORT} `)
})


