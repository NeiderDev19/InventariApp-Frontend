import { Producto } from "./producto";
import { Proveedor } from "./proveedor";

export interface LoteProducto {
    id?:number,
    producto:Producto,
    precioCompra:number,
    precioVentaSugerido:number,
    cantidad:number,
    cantidadAgregada:number,
    proveedor:Proveedor,
    fechaCompra:Date
}