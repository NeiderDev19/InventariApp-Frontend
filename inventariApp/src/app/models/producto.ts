import { Categoria } from "./categoria";

export interface Producto{
    idProducto?:number,
    nombre:string,
    descripcion:string,
    stockActual : number,
    stockMinimo : number,
    unidad : string,
    codigoBarras:string,
    activo:boolean,
    categoria : Categoria,
    precioVenta:number,
    fechaCreacion:Date
}