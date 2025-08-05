//librerias
import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { test } from "./backend/controllers/empleados.controller.js";

dotenv.config();
mongoose.connect(process.env.urlBD)
.then(()=>{
    console.log("Funciona la base de datos")
})
.catch((error)=>{
    console.log("no funciona la base de datos", error)
})

//generamos servidor
const app = express();

app.use(cors());

app.listen(4000, ()=>{
    console.log("Se escucha el servidor correctamente")
})

test();
