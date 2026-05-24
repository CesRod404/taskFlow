import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();

const app= express();

app.use(cors())
app.use(express.json())


app.get("/", (request, response)=>{
    response.json()({
        message:"El API funciona correctamente"
    })
})


const PORT= process.env.PORT || 3000;

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})
