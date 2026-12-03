export interface DetalleVenta {
  idDetalle: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  iva: number;
  total: number;

  producto: {
    idProducto: number;
    nombre: string;
    descripcion: string;
    unidad: string;
    codigoBarras: string;
    precioVenta: number;
  };

  venta: {
    idVenta: number;
    fechaVenta: string;
    total: number;
    subtotal: number;
    totalIva: number;
    formaPago: string;
    cliente: string;
  };
}