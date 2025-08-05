import { modeloEmpleados } from "../models/empleados.model.js";
import { modeloDesempleados } from "../models/empleados.model.js";

modeloEmpleados.create({
    name:"papito",
    apepat:"lopez",
    apemat:"martinez",
    sueldo:23000,
},
{
    name:"Alma",
    apepat:"gozo",
    apemat:"Marcela",
    sueldo:30000,
}
)

modeloDesempleados.create({
    name:"Michael",
    apepat:"Jackson",
    apemat:"Elvis",
    sueldo:1000000,
})

export const test =()=>{
    console.log("Llamando el controlador desde app.js")
}