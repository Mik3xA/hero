import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent {
  nombre: string = 'Juan';
  edad: number = 25;
  nombreCapitalizado: string = this.nombre.toUpperCase();

  nuevoNombre: string = '';
  nuevaEdad: number | null = null;
  nuevoNombreCapitalizado: string = '';

  cambiarNombre() {
    if (this.nuevoNombre.trim() !== '') {
      this.nombre = this.nuevoNombre;
      this.nombreCapitalizado = this.nombre.toUpperCase();
      this.nuevoNombre = '';
    }
  }

  cambiarEdad() {
    if (this.nuevaEdad !== null) {
      this.edad = this.nuevaEdad;
      this.nuevaEdad = null;
    }
  }

  resetNombreCapitalizado() {
    if (this.nuevoNombreCapitalizado.trim() !== '') {
      this.nombreCapitalizado = this.nuevoNombreCapitalizado.toUpperCase();
      this.nuevoNombreCapitalizado = '';
    }
  }
}
