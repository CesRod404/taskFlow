import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { response } from "express";


export const register= async (request, response)=>{
    try{
        const {username, email, password} = request.body;

        const existingUser= await pool.query(
            `SELECT * FROM users WHERE email = $1`,
            [email]
        );

        if (existingUser.rows.length > 0){

            return responese.status(400).json({
                message:"El usuario ya existe"
            })
        }

        const hashedPassword= bcrypt.hash(password, 10)

        const newUser = await pool.query(
            `
            INSERT INTO users (
                username,
                email,
                password
            )
            VALUES ($1, $2, $3)
            RETURNING id, username, email
            `,
            [
                username,
                email,
                hashedPassword
            ]
        );

        response.status(201).json({
            message:"Usuario creado",
            user: newUser.rows[0],
        })


    }catch(error){
        response.status(500).json({
            error: error.message,
        })
    }
}

