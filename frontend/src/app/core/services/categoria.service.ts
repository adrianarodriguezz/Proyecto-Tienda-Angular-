import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria.model';

@Injectable({providedIn: 'root'})
export class CategoriaService {
    private readonly apiUrl = "http://localhost:3000/api/categorias"

    constructor(private http: HttpClient){}

    listar(): Observable<Categoria[]>{
        return this.http.get<Categoria[]>(this.apiUrl)
    }

    buscarPorNombre(nombre: string): Observable<Categoria[]>{
        return this.http.get<Categoria[]>(`${this.apiUrl}/buscar?nombre=${encodeURIComponent(nombre)}`)
    }

    buscarPorId(id: number): Observable<Categoria>{
        return this.http.get<Categoria>(`${this.apiUrl}/${id}`)
    }

    insertar(categoria: Categoria): Observable<Categoria>{
        return this.http.post<Categoria>(this.apiUrl, categoria)
    }
}