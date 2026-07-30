import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { ILoginRequest } from '../../interfaces/login-request';

@Component({
  selector: 'app-login-modal',
  imports: [FormsModule],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.css',
})
export class LoginModal {
  @Output() cerrar = new EventEmitter<void>();

  email: string = '';
  password: string = '';
  mensajeError: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onCancelar(): void {
    this.cerrar.emit();
  }

  onEntrar(): void {
    this.mensajeError = '';

    if (!this.email || !this.password) {
      this.mensajeError = 'Debes ingresar email y password';
      return;
    }

    const request: ILoginRequest = {
      email: this.email,
      password: this.password
    };

    this.authService.login(request).subscribe({
      next: (response) => {
        if (response.succes && response.token) {
          this.authService.guardarToken(response.token);
          this.cerrar.emit();
          this.router.navigate(['/usuario']);
        } else {
          this.mensajeError = response.message;
        }
      },
      error: (err) => {
        this.mensajeError = err.error?.message || 'Email o password incorrectos';
      }
    });
  }
}
