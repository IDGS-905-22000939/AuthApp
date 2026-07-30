import { Component } from '@angular/core';
import { RegistroModal } from '../registro-modal/registro-modal';
import { LoginModal } from '../login-modal/login-modal';

@Component({
  selector: 'app-inicio',
  imports: [RegistroModal, LoginModal],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  mostrarRegistro: boolean = false;
  mostrarLogin: boolean = false;
  mensajeExito: string = '';

  abrirRegistro(): void {
    this.mostrarRegistro = true;
  }

  cerrarRegistro(): void {
    this.mostrarRegistro = false;
  }

  onRegistroExitoso(): void {
    this.mostrarRegistro = false;
    this.mensajeExito = 'Registro exitoso, ya puedes iniciar sesión';
    setTimeout(() => this.mensajeExito = '', 4000);
  }

  abrirLogin(): void {
    this.mostrarLogin = true;
  }

  cerrarLogin(): void {
    this.mostrarLogin = false;
  }
}
