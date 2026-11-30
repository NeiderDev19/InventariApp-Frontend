import { ChangeDetectorRef, Component } from '@angular/core';
import { VentaService } from '../../services/ventas.service';
import { CommonModule, formatDate } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-tablero-dashboard',
  imports: [CommonModule],
  templateUrl: './tablero-dashboard.html',
  styleUrl: './tablero-dashboard.scss',
})
export class TableroDashboard {

  constructor (
    private ventaService: VentaService,
    private cdr: ChangeDetectorRef
  ){

  }


  totalDia: number = 0;
cantidadVentas: number = 24; // Mock
ticketPromedio: number = 0;
productosBajoStock: number = 5; // Mock
fechaActual: string = '';

ngOnInit(): void {
    this.cargarTotalDelDia();
  }

  cargarTotalDelDia() {
    // 1. Obtenemos la fecha de hoy en formato YYYY-MM-DD
    // Usamos 'en-US' para el formato, pero la fecha será la local del navegador
    const hoy = formatDate(new Date(), 'yyyy-MM-dd', 'en-US');
    this.fechaActual = hoy;
    console.log('Fecha actual:', this.fechaActual);


    // 3. Llamamos al servicio
    this.ventaService.getTotalDia(hoy).subscribe({
      next: (total) => {
        this.totalDia = total;
        this.cdr.markForCheck();
        console.log('Total del día:', this.totalDia);
      },
      error: (err) => {
        console.error('Error al obtener el total del día:', err);
      }
    });
  }

calcularTicketPromedio() {
  this.ticketPromedio = this.cantidadVentas > 0 ? (this.totalDia / this.cantidadVentas) : 0;
}

}
