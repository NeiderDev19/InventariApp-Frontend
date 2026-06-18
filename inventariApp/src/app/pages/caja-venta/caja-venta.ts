import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentaService } from '../../services/ventas.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-caja-venta',
  standalone: true,
  imports: [CommonModule, FormsModule, ToastModule,],
  templateUrl: './caja-venta.html',
  styleUrl: './caja-venta.scss',
  providers: [MessageService] // Agregar a proveedores si no es global
})
export class CajaVenta implements OnInit {

  busqueda: string = '';
  carrito: any[] = [];

  totalVenta: number = 0;
  iva: number = 0;
  subtotal: number = 0;
  efectivoRecibido: number = 0;

  productos: Producto[] = []; // 🔹 base (NO se toca)
  productosFiltrados: any[] = []; // 🔹 resultados

  timeout: any;

  constructor(
    private productoService: ProductoService,
    private ventaService: VentaService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.getProductos();
  }

  // 🔥 Obtener productos una sola vez
  getProductos() {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  // 🔎 Búsqueda rápida con debounce
  buscarProductos(event: any) {
    const query = event.target.value.toLowerCase().trim();

    clearTimeout(this.timeout);

    this.timeout = setTimeout(() => {

      if (query.length === 0) {
        this.productosFiltrados = [];
        return;
      }

      this.productosFiltrados = this.productos.filter(prod =>
        prod.nombre.toLowerCase().includes(query) ||
        prod.codigoBarras?.toString().includes(query)
      );

    }, 150);
  }

  // ➕ Agregar producto al carrito
  agregarProducto(producto: any) {

    const existe = this.carrito.find(p => p.idProducto === producto.idProducto);

    if (existe) {
      existe.cantidad++;
    } else {
      this.carrito.push({
        ...producto,
        cantidad: 1
      });
    }

    this.busqueda = '';
    this.productosFiltrados = [];
    this.calcularTotales();
  }

  // ➕➖ Cantidades
  aumentarCantidad(item: any) {
    item.cantidad++;
    this.calcularTotales();
  }

  disminuirCantidad(item: any) {
    if (item.cantidad > 1) {
      item.cantidad--;
    } else {
      this.eliminarProducto(item);
    }
    this.calcularTotales();
  }

  // ❌ Eliminar producto
  eliminarProducto(item: any) {
    this.carrito = this.carrito.filter(p => p !== item);
    this.calcularTotales();
  }

  // 💰 Calcular totales
  calcularTotales() {
    this.subtotal = this.carrito.reduce(
      (acc, p) => acc + (p.precioVenta * p.cantidad), 0
    );

    this.iva = this.subtotal * 0.19;
    this.totalVenta = this.subtotal + this.iva;
  }

  // 💸 Calcular vuelto
  get vuelto(): number {
    return this.efectivoRecibido - this.totalVenta;
  }

  nombreCliente: string = '';
  formaPago: string = '';
  idUsuarioActual: number = 1;

  seleccionarMetodoPago(metodo: string) {
    this.formaPago = metodo;
    if (metodo !== 'efectivo') {
      this.efectivoRecibido = this.totalVenta;
    }
  }

  realizarVenta() {
    // 1.Validaciones basicas
    if (this.carrito.length === 0) return;
    if (this.formaPago === 'Efectivo' && this.efectivoRecibido < this.totalVenta) {
      alert('El efectivo recibido es menor al total')
      return;
    }

    //2.Mapear el carrito al formato detalles
    const detallesVenta = this.carrito.map(item => ({
      idProducto: item.idProducto,
      cantidad: item.cantidad
    }));

    const ventaData = {
      idUsuario: this.idUsuarioActual,
      formaPago: this.formaPago,
      detalles: detallesVenta,
      cliente: this.nombreCliente
    };

    // 4. Llamar al servicio
    this.ventaService.realizarVenta(ventaData).subscribe({
      next: (res) => {
        console.log('Venta realizada con éxito', res);

        this.messageService.add({
          severity: 'success',
          summary: '¡Venta Exitosa!',
          detail: 'El ticket se está imprimiendo...',
          life: 3000
        });

        // 2. Ejecutamos la impresión silenciosa
        this.imprimirTicketSilencioso(res.idVenta);

        this.limpiarCaja();
        // Aquí podrías mostrar un Toast de éxito o imprimir ticket
      },
      error: (err) => {
        console.error('Error al procesar venta', err);
      }
    });

  }

  private imprimirTicketSilencioso(idVenta: number) {
    this.ventaService.descargarFactura(idVenta).subscribe((blob: Blob) => {
      const url = URL.createObjectURL(blob);
      const iframe = document.createElement('iframe');

      iframe.style.display = 'none'; // Que nadie lo vea
      iframe.src = url;
      document.body.appendChild(iframe);

      iframe.onload = () => {
        iframe.contentWindow?.print(); // Dispara el diálogo de impresión

        // Limpieza de memoria
        setTimeout(() => {
          document.body.removeChild(iframe);
          URL.revokeObjectURL(url);
        }, 2000);
      };
    });
  }



  limpiarCaja() {
    this.carrito = [];
    this.nombreCliente = 'Venta de Mostrador';
    this.formaPago = '';
    this.efectivoRecibido = 0;
    this.subtotal = 0;
    this.iva = 0;
    this.totalVenta = 0;
  }



  // 🔒 Cerrar dropdown
  cerrarResultados() {
    setTimeout(() => {
      this.productosFiltrados = [];
    }, 200);
  }
}