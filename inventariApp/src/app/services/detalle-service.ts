import { Injectable } from '@angular/core';
import { DetalleVenta } from '../models/detalle-venta';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DetalleService {

  private apiUrl = 'http://localhost:8080/api/detalle/venta';

  constructor(private http: HttpClient) {}

  getDetalleVentaById(idVenta: number) {
  return this.http.get<DetalleVenta[]>(
    `${this.apiUrl}/${idVenta}`
  );
}
  
}
