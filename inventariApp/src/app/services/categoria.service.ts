import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';


@Injectable({
  providedIn: 'root',
})
export class CategoriaService {

  private apiUrl = 'http://localhost:8080/api/categoria';

  constructor(private http: HttpClient) {}

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  crearCategoria(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.apiUrl}/save`, categoria);
  }

  editarEstado(categoria:Categoria):Observable<Categoria> {
    return this.http.patch<Categoria>(`${this.apiUrl}/estado/${categoria.idCategoria}`,categoria.activo)
  }
  
}
