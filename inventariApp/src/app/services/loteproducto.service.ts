import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoteProducto } from '../models/loteproducto';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class LoteProductoService {

    private apiUrl = 'http://localhost:8080/api/lote/producto';

    constructor(private http: HttpClient) {}

    getLotes() :Observable<LoteProducto[]>{
      return this.http.get<LoteProducto[]>(this.apiUrl);
    }

    getLotesProducto(id:number) : Observable<LoteProducto[]>{
      return this.http.get<LoteProducto[]>(`${this.apiUrl}/${id}`)
    }

    addLoteProducto(producto:any) : Observable<Producto> {
      return this.http.post<Producto>(this.apiUrl,producto);
    }

  
  
}
