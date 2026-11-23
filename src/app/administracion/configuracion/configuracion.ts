import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-configuracion',
  imports: [FormsModule, RouterLink],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.css'
})
export class Configuracion {

  configuracion = {
    alertas: true,
    deteccionHumana: true,
    deteccionVehicular: true,
    deteccionMotocicletas: true,
    sonidoAlerta: true
  };

  guardarConfiguracion() {
    alert('Configuración guardada correctamente');
  }

}