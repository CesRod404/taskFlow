import express, { json, request, response } from "express";
import cors from "cors"
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"
import pool from "./config/db.js";

dotenv.config()

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)

app.get("/", async (request, response)=>{
    try{
        const result = await pool.query(
            "SELECT NOW()"
        );


        response.json({
            message: "¨Postgres conectado ",
            databaseTime: result.rows[0]
        })

    }catch(error){
        response.status(500).json({
            message:error.message
        })

    }
})

const PORT = process.env.PORT || 3000;


app.listen(PORT, ()=>{
    console.log(`Servidor ejecutandose en puerto ${PORT}`)
    
})
