import {Schema, model} from "mongoose";

const esquemaEmpleados = new Schema({
    name:String,
    apepat:String,
    apemat:String,
    sueldo:Number,
})

export const modeloEmpleados = new model ("Tabla de empleados", esquemaEmpleados)
export const modeloDesempleados = new model ("Despedidos", esquemaEmpleados)