import { Component, OnInit } from '@angular/core';
import { Categoria } from '../../models/categoria';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../services/categoria.service';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { MultiSelectModule } from 'primeng/multiselect';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-categorias',
  imports: [CommonModule, FormsModule,TableModule,SelectModule, IconFieldModule, InputIconModule, MultiSelectModule, TableModule, TagModule, InputTextModule,ButtonModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.scss',
})
export class Categorias implements OnInit {

  categorias: Categoria[] = [];

  nuevaCategoria: Categoria = {
    nombre: '',
    activo: true,
  };

  editCategoria: Categoria = {
    idCategoria: 0,
    nombre: '',
    activo: true
  }

 statuses = [
  { label: 'Activo', value: true },
  { label: 'Inactivo', value: false}
];


  constructor(private categoriaService: CategoriaService) { }

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  modalAbierto = false;

  modoEdicion = false;

  abrirModalCrear() {
    this.modoEdicion = false;
    this.nuevaCategoria = { nombre: '', activo: true }
    this.modalAbierto = true;
  }

  abrirModalEditar(categoria: Categoria) {
    this.modoEdicion = true;
    this.editCategoria = { ...categoria };
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.nuevaCategoria = { nombre: '', activo: true }
  }

  guardarCategoria() {

    if (this.modoEdicion) {
      this.categoriaService
        .editarEstado(this.editCategoria)
        .subscribe(() => {
          this.cerrarModal();
          this.cargarCategorias();
        });

    } else {
      this.categoriaService
        .crearCategoria(this.nuevaCategoria)
        .subscribe(() => {
          this.cerrarModal();
          this.cargarCategorias();
        });
    }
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


}
