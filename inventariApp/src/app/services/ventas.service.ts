import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Venta } from '../models/venta';
import { Observable } from 'rxjs/internal/Observable';
import { formatDate } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class VentaService {

  private apiUrl = 'http://localhost:8080/api/ventas';

  constructor(private http: HttpClient) { }

  getVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.apiUrl);
  }

  getTotalDia(fechaConsulta: string): Observable<number> {
  return this.http.request<number>('GET', `${this.apiUrl}/totalDia`, {
    body: { fecha: fechaConsulta }
  });
  }

  realizarVenta(venta: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/realizar`, venta);
  }

  descargarFactura(id: any): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/factura/${id}`, {
      responseType: 'blob' // CRUCIAL: Esto le dice a Angular que descargue un archivo, no un JSON
    });
  }

}
