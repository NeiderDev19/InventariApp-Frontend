import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TagModule } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/proveedor';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    TableModule, 
    InputTextModule, 
    IconFieldModule, 
    InputIconModule, 
    TagModule, 
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './proveedores.html'
})
export class Proveedores implements OnInit {
  // Listado principal
  proveedores: Proveedor[] = [];
  
  // Objeto para el formulario (modelo)
  proveedor: Proveedor = this.resetProveedor();
  
  // Control de UI
  displayDialog: boolean = false;
  isEdit: boolean = false;
  loading: boolean = false;

  constructor(
    private proveedorService: ProveedorService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.loading = true;
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data;
        this.loading = false;
      },
      error: () => {
        this.showToast('error', 'Error', 'No se pudo conectar con el servidor');
        this.loading = false;
      }
    });
  }

  // Abrir modal para crear
  openNew() {
    this.proveedor = this.resetProveedor();
    this.isEdit = false;
    this.displayDialog = true;
  }

  // Abrir modal para editar
  editProveedor(p: Proveedor) {
    // Usamos spread operator (...) para no modificar la fila de la tabla antes de guardar
    this.proveedor = { ...p };
    this.isEdit = true;
    this.displayDialog = true;
  }

  save() {
    // Validación básica
    if (!this.proveedor.empresa || !this.proveedor.nit) {
      this.showToast('warn', 'Atención', 'Nombre y NIT son obligatorios');
      return;
    }

    if (this.isEdit) {
      this.proveedorService.actualizarProveedor(this.proveedor.id!, this.proveedor).subscribe({
        next: () => {
          this.showToast('success', 'Actualizado', 'Proveedor modificado con éxito');
          this.finalizarGuardado();
        }
      });
    } else {
      this.proveedorService.guardarProveedor(this.proveedor).subscribe({
        next: () => {
          this.showToast('success', 'Registrado', 'Nuevo proveedor agregado');
          this.finalizarGuardado();
        }
      });
    }
  }

  delete(id: number) {
    if (confirm('¿Estás seguro de eliminar este proveedor?')) {
      this.proveedorService.eliminarProveedor(id).subscribe({
        next: () => {
          this.showToast('info', 'Eliminado', 'El proveedor ha sido removido');
          this.listar();
        }
      });
    }
  }

  // Auxiliares
  private finalizarGuardado() {
    this.listar();
    this.displayDialog = false;
    this.proveedor = this.resetProveedor();
  }

  private resetProveedor(): Proveedor {
    return {
      id: 0,
      empresa: '',
      nit: '',
      celular: '',
      vendedor: '',
      email: '',
      estado: true,
      direccion: '',
    };
  }

  private showToast(severity: string, summary: string, detail: string) {
    this.messageService.add({ severity, summary, detail, life: 3000 });
  }
}
  
