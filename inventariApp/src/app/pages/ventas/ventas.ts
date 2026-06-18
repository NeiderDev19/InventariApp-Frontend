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

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, FormsModule, TableModule, SelectModule, IconFieldModule, InputIconModule, MultiSelectModule, TableModule, TagModule, InputTextModule, BadgeModule, ButtonModule, CardModule,ToastModule,RippleModule,DatePickerModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.scss',
})
export class Ventas implements OnInit{

  ventas: Venta[] = [];

  // 1. DECLARA LA PROPIEDAD AQUÍ
  fechaFiltro: Date[] | undefined;

  constructor(private ventaService:VentaService) {}

  ngOnInit(): void {
    this.ventaService.getVentas().subscribe(data => {
        this.ventas = data;
      }
    )
  }


}
