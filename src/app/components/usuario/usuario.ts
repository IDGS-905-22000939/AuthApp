import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IUsuario } from '../../interfaces/usuario';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuario',
  imports: [],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario implements OnInit {
  usuario: IUsuario | null = null;
  token: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (!this.authService.estaLogueado()) {
      this.router.navigate(['/']);
      return;
    }

    this.token = this.authService.getToken();

    this.authService.me().subscribe({
      next: (data) => {
        this.usuario = data;
        this.cdr.markForCheck();
      },
      error: () => {
        this.authService.eliminarToken();
        this.router.navigate(['/']);
      }
    });
  }

  onLogout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.eliminarToken();
        this.router.navigate(['/']);
      },
      error: () => {
        this.authService.eliminarToken();
        this.router.navigate(['/']);
      }
    });
  }
}
