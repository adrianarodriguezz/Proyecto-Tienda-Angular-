import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  selector: 'app-layout-componente',
  styleUrl: './layout-componente.css',
  templateUrl: './layout-componente.html',
})
export class LayoutComponente {
  constructor(private authService : AuthService){}

  logout(){
    this.authService.logout()
  }
}
