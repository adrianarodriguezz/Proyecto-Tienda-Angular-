import { Component, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login-componente',
  styleUrl: './login-componente.css',
  templateUrl: './login-componente.html',
})
export class LoginComponente {
  correo = signal<string>('')
  password = signal<string>('')
  errorMsg = signal<string>('')
  cargando = signal<boolean>(false)

  constructor(private authService: AuthService, private router:Router){}

  onLogin(){
    if(!this.correo() || !this.password()){
      this.errorMsg.set("Ingrese correo y contraseña")
      return
    }

    this.errorMsg.set('')
    this.cargando.set(true)

    this.authService.login(this.correo(), this.password()).subscribe({
      next:() => {
        this.cargando.set(false)
        this.router.navigate(["/dashboard/productos"])
      },
      error: (err) => {
        this.cargando.set(false)
        this.errorMsg.set(err.error?.mensaje || 'Error en el servidor')
      }
    })
  }
}
