import { Component, OnInit } from '@angular/core';
import { VentaService } from '../../services/ventas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Venta } from '../../models/venta';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { IconFieldModule } from 'primeng/iconfield';
import { TagModule } from 'primeng/tag';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { RippleModule } from 'primeng/ripple';
import { DatePickerModule } from 'primeng/datepicker';
import { DetalleVenta } from '../../models/detalle-venta';
import { DetalleService } from '../../services/detalle-service';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, FormsModule, TableModule, SelectModule, IconFieldModule, InputIconModule, MultiSelectModule, TableModule, TagModule, InputTextModule, BadgeModule, ButtonModule, CardModule, ToastModule, RippleModule, DatePickerModule,DialogModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.scss',
})
export class Ventas implements OnInit {

  ventas: Venta[] = [];

  detallesVenta: DetalleVenta[] = [];

  visibleDetalles: boolean = false;
  cargandoDetalles: boolean = false;

  // 1. DECLARA LA PROPIEDAD AQUÍ
  fechaFiltro: Date[] | undefined;

  constructor(private ventaService: VentaService,
     private detalleVentaService: DetalleService
  ) { }

  ngOnInit(): void {
    this.ventaService.getVentas().subscribe(data => {
      this.ventas = data;
    }
    )
  }

  verDetalles(idVenta: number): void {

  console.log('ID de venta seleccionado:', idVenta);

  this.visibleDetalles = true;
  this.cargandoDetalles = true;
  this.detallesVenta = [];

  this.detalleVentaService.getDetalleVentaById(idVenta)
    .subscribe({
      next: (data) => {
        console.log('Detalles recibidos:', data);

        this.detallesVenta = data;
        this.cargandoDetalles = false;
      },
      error: (error) => {
        console.error('Error al consultar detalles:', error);
        this.cargandoDetalles = false;
      }
    });
}


}
