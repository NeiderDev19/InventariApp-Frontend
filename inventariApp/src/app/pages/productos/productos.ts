import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { MultiSelectModule } from 'primeng/multiselect';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria';
import { ToastModule } from 'primeng/toast';
import { RippleModule } from 'primeng/ripple';
import { MessageService } from 'primeng/api';
import { RouterLink } from "@angular/router";
import { LoteProductoService } from '../../services/loteproducto.service';
import { Proveedor } from '../../models/proveedor';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, FormsModule, TableModule, SelectModule, IconFieldModule, InputIconModule, MultiSelectModule, TableModule, TagModule, InputTextModule, BadgeModule, ButtonModule, CardModule, ToastModule, RippleModule],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
  providers: [
    MessageService
  ]
})
export class Productos implements OnInit {

  productos: Producto[] = [];

  categorias: Categoria[] = [];

  // Listado principal
  proveedores: Proveedor[] = [];

  proveedorSeleccionado: Proveedor | null = null;


  nuevo: any = {
    idProducto: 0,
    nombre: '',
    descripcion: '',
    stockMinimo: 0,
    codigoBarras: 0,
    idCategoria: 0,
    precioVenta: 0,
    unidad: ''
  };

  detalleProducto: any = [];

  productoSeleccionado: any = null;


  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private cd: ChangeDetectorRef,
    private messageService: MessageService,
    private loteProductoService: LoteProductoService,
    private proveedorService: ProveedorService,

  ) { }


  ngOnInit(): void {
    this.getProductos();
    this.cargarCategorias();
    this.cargarProveedores();
  }

  getProductos() {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  cargarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data.filter(p => p.estado);
        console.log('Proveedores:', this.proveedores);
      },
      error: (error) => {
        console.error('Error al cargar proveedores:', error);
      }
    });
  }

  rowClass(producto: Producto) {
    if (producto.stockActual === 0) {
      return 'bg-red-100 text-red-900 font-bold';
    }

    if (producto.stockActual <= producto.stockMinimo) {
      return 'bg-yellow-100';
    }

    return '';
  }

  rowStyle(producto: Producto) {
    if (producto.stockActual === 0) {
      return { fontWeight: 'bold', fontStyle: 'italic' };
    }
    return {};
  }


  stockSeverity(producto: Producto) {
    if (producto.stockActual === 0) return 'danger';
    else if (producto.stockActual > 0 && producto.stockActual < producto.stockMinimo) return 'warn';
    else return 'success';
  }

  getSeverity(status: boolean) {
    switch (status) {
      case false:
        return 'danger';

      case true:
        return 'success';

      /*   case 'new':
            return 'info';
    
        case 'negotiation':
            return 'warn';
    
        case 'renewal':
            return null; */
    }
  }

  filtroActivo: boolean = false;

  toggleFiltro() {
    this.filtroActivo = !this.filtroActivo;
  }

  //Formulario
  mostrarFormulario: boolean = false;

  modoEdicion = false;

  modalAbierto = false;

  nuevoProducto() {
    this.mostrarFormulario = true;
    this.modoEdicion = false;
    this.cargarCategorias();
  }

  abrirModalLotes(producto: any) {
    this.modalAbierto = true;
    this.productoSeleccionado = producto;
    this.detalleProducto = producto;
    this.cargarLotesProducto(producto.idProducto);
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.lotesProductos = [];
    this.lotesFiltrados = [];
  }

  lotesProductos: any[] = [];
  lotesFiltrados: any[] = [];

  cargarLotesProducto(id: number) {
    this.loteProductoService.getLotesProducto(id).subscribe(data => {
      this.lotesProductos = data;
      this.lotesFiltrados = this.lotesProductos.filter(lote =>
        lote.cantidad > 0
      );
      this.cd.detectChanges();
    })
  }





  guardarProducto() {
    // aquí llamas al servicio
    // this.productoService.crearProducto(this.nuevo).subscribe(...)
    if (this.modoEdicion) {
      this.productoService.editarProducto(this.nuevo).subscribe(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Producto guardado correctamente'
        });
        setTimeout(() => this.cancelarFormulario());
        this.cd.detectChanges();
      });
    } else {
      this.productoService.guardarProducto(this.nuevo).subscribe(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Producto actualizado correctamente'
        });
        setTimeout(() => this.cancelarFormulario());
        this.cd.detectChanges();
      });
    }
    console.log(this.nuevo);
  }

  cancelarFormulario() {
    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.nuevo = {
      nombre: '',
      descripcion: '',
      stockMinimo: 0,
      codigoBarras: 0,
      idCategoria: 0
    };
    this.getProductos();
  }

  editarProducto(producto: Producto) {
    this.nuevo = { ...producto }
    this.modoEdicion = true;
    this.mostrarFormulario = true;
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriaService.getCategorias().subscribe(data => {
      this.categorias = data;
    })
  }

  cargarProductoId(id: number) {
    this.productoService.getProductoById(id).subscribe(data => {
      this.detalleProducto = data;
    })
  }

  agregarLote = false;


  addLote(producto: any) {
    this.agregarLote = true;
    this.mostrarFormulario = false;
    this.detalleProducto = producto;
    this.productoSeleccionado = producto;
    this.loteProducto.idProducto = producto.idProducto;
    console.log(this.loteProducto.idProducto);
  }



  volverListado() {
    this.agregarLote = false;
    this.productoSeleccionado = null;
  }

  cancelarGuardado() {
    this.agregarLote = false;
    this.productoSeleccionado = null;
  }

  loteProducto: any = {
    idProducto: 0,
    precioCompra: 0,
    precioVentaSugerido: 0,
    iva: 0,
    cantidad: 0,
    proveedor: null
  }

  guardarLoteProducto() {

    if (!this.proveedorSeleccionado) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debe seleccionar un proveedor'
      });
      return;
    }

    this.loteProducto.proveedor = this.proveedorSeleccionado;


    this.loteProductoService.addLoteProducto(this.loteProducto).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Lote agregado correctamente'
      });
      setTimeout(() => this.volverListado());
      this.getProductos();
      this.cargarLotesProducto(this.loteProducto.idProducto);
      this.cd.detectChanges();
    })
    console.log(this.loteProducto);
  }

  // En tu clase de Productos
  categoriaSeleccionada: any = null;

  resetearTodo(dt: any) {
    // 1. Limpiar la tabla de PrimeNG (Buscador global y filtros de columna)
    dt.clear();

    // 2. Limpiar nuestras variables manuales
    this.categoriaSeleccionada = null;
    this.filtroActivo = false;

    // 3. Si tienes lógica específica de stock en el toggleFiltro, 
    // asegúrate de llamar al método que recarga la lista original aquí.
    this.getProductos();
  }




}
