import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-camaras',
imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './camaras.html',
  styleUrl: './camaras.css'
})
export class Camaras {

  camaras = [
    {
      nombre: 'Cámara_1',
      ubicacion: 'Entrada',
      estado: 'Activa',
      personas: true,
      vehiculos: false,
      motocicletas: false
    },
    {
      nombre: 'Cámara_2',
      ubicacion: 'Salida',
      estado: 'Activa',
      personas: true,
      vehiculos: true,
      motocicletas: false
    },
    {
      nombre: 'Cámara_3',
      ubicacion: 'Estacionamiento',
      estado: 'Activa',
      personas: true,
      vehiculos: true,
      motocicletas: true
    },
    {
      nombre: 'Cámara_4',
      ubicacion: 'Patio',
      estado: 'Activa',
      personas: true,
      vehiculos: false,
      motocicletas: false
    },
    {
      nombre: 'Cámara_5',
      ubicacion: 'Cancha',
      estado: 'Inactiva',
      personas: true,
      vehiculos: false,
      motocicletas: false
    },
    {
      nombre: 'Cámara_6',
      ubicacion: 'Azotea',
      estado: 'Activa',
      personas: true,
      vehiculos: false,
      motocicletas: false
    }
  ];

  mostrarFormulario = false;
  modoEdicion = false;

  camaraSeleccionada = {
    nombre: '',
    ubicacion: '',
    estado: 'Activa',
    personas: false,
    vehiculos: false,
    motocicletas: false
  };

  editarCamara(camara: any) {
    this.modoEdicion = true;
    this.mostrarFormulario = true;

    this.camaraSeleccionada = { ...camara };
  }

  agregarCamara() {
    this.modoEdicion = false;
    this.mostrarFormulario = true;

    this.camaraSeleccionada = {
      nombre: '',
      ubicacion: '',
      estado: 'Activa',
      personas: false,
      vehiculos: false,
      motocicletas: false
    };
  }

  guardarCambios() {

    if (this.modoEdicion) {

      const indice = this.camaras.findIndex(
        camara => camara.nombre === this.camaraSeleccionada.nombre
      );

      if (indice !== -1) {
        this.camaras[indice] = { ...this.camaraSeleccionada };
      }

    } else {

      this.camaras.push({
        ...this.camaraSeleccionada
      });

    }

    this.mostrarFormulario = false;
  }

  cancelar() {
    this.mostrarFormulario = false;
  }

    eliminarCamara(camara: any) {

    const confirmar = confirm(
      `¿Deseas eliminar ${camara.nombre}?`
    );

    if (confirmar) {
      const indice = this.camaras.indexOf(camara);

      if (indice !== -1) {
        this.camaras.splice(indice, 1);
      }
    }
  }
}