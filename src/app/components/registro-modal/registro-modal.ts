import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { IRegisterRequest } from '../../interfaces/register-request';

@Component({
  selector: 'app-registro-modal',
  imports: [FormsModule],
  templateUrl: './registro-modal.html',
  styleUrl: './registro-modal.css',
})
export class RegistroModal {
  @Output() cerrar = new EventEmitter<void>();
  @Output() registroExitoso = new EventEmitter<void>();

  nombreCompleto: string = '';
  email: string = '';
  password: string = '';
  mensajeError: string = '';

  constructor(private authService: AuthService) {}

  onCancelar(): void {
    this.cerrar.emit();
  }

  onRegistrar(): void {
    this.mensajeError = '';

    const request: IRegisterRequest = {
      nombreCompleto: this.nombreCompleto,
      email: this.email,
      password: this.password
    };

    this.authService.register(request).subscribe({
      next: (response) => {
        if (response.succes) {
          this.registroExitoso.emit();
        } else {
          this.mensajeError = response.message;
        }
      },
      error: (err) => {
        this.mensajeError = err.error?.message || 'Ocurrió un error al registrar. Revisa tus datos';
      }
    });
  }
}
