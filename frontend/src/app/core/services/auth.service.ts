import { computed, Injectable, signal } from "@angular/core";
import { AuthResponse, Usuario } from "../models/usuario.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { tap } from "rxjs";

@Injectable({providedIn: 'root'})
export class AuthService{
    private readonly apiUrl = 'http://localhost:3000/api/auth';

    currentUser = signal<Usuario | null>(this.obtenerUsuarioStorage());
    isLoggedIn = computed(() => !!this.currentUser());

    constructor(private http:HttpClient, private router:Router) {}

    login(correo:string, password:string){
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, {correo, password}).pipe(
            tap((res) =>{
                localStorage.setItem('token', res.token);
                localStorage.setItem('usuario', JSON.stringify(res.usuario));
                this.currentUser.set(res.usuario);
            })
        )
    }

    logout(){
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        this.currentUser.set(null);
        this.router.navigate(['/login']);
    }

    getToken():string | null{
        return localStorage.getItem('token');
    }

    private obtenerUsuarioStorage(): Usuario | null{
        const raw = localStorage.getItem('usuario');
        return raw ? JSON.parse(raw) : null;
    }
}