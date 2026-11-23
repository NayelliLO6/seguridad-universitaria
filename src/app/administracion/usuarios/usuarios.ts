import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios {

  usuarios = [
    {
      nombre: 'Administrador Principal',
      usuario: 'admin',
      contrasena: '123456',
      rol: 'Administrador',
      estado: 'Activo'
    },
    {
      nombre: 'Juan Pérez',
      usuario: 'jperez',
      contrasena: '123456',
      rol: 'Operador',
      estado: 'Activo'
    },
    {
      nombre: 'María López',
      usuario: 'mlopez',
      contrasena: '123456',
      rol: 'Visualizador',
      estado: 'Inactivo'
    }
  ];

  mostrarFormulario = false;
  modoEdicion = false;

  usuarioSeleccionado = {
    nombre: '',
    usuario: '',
    contrasena: '',
    rol: 'Operador',
    estado: 'Activo'
  };

  editarUsuario(usuario: any) {
    this.modoEdicion = true;
    this.mostrarFormulario = true;

    this.usuarioSeleccionado = { ...usuario };
  }

  agregarUsuario() {
    this.modoEdicion = false;
    this.mostrarFormulario = true;

    this.usuarioSeleccionado = {
      nombre: '',
      usuario: '',
      contrasena: '',
      rol: 'Operador',
      estado: 'Activo'
    };
  }

  guardarCambios() {

    if (this.modoEdicion) {

      const indice = this.usuarios.indexOf(
        this.usuarioSeleccionado
      );

      const usuarioAnterior = this.usuarios.find(
        usuario =>
          usuario.usuario === this.usuarioSeleccionado.usuario
      );

      if (usuarioAnterior) {
        const posicion = this.usuarios.indexOf(usuarioAnterior);

        if (posicion !== -1) {
          this.usuarios[posicion] = {
            ...this.usuarioSeleccionado
          };
        }
      }

    } else {

      this.usuarios.push({
        ...this.usuarioSeleccionado
      });

    }

    this.mostrarFormulario = false;
  }

  eliminarUsuario(usuario: any) {

    const confirmar = confirm(
      `¿Deseas eliminar al usuario ${usuario.nombre}?`
    );

    if (confirmar) {

      const indice = this.usuarios.indexOf(usuario);

      if (indice !== -1) {
        this.usuarios.splice(indice, 1);
      }

    }
  }

  cancelar() {
    this.mostrarFormulario = false;
  }
}