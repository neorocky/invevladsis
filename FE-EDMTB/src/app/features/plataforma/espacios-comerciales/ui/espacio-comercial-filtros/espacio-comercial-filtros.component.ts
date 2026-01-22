import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormUtils } from '../../../../../utils/form-utils';
import { Select } from 'primeng/select';

@Component({
  selector: 'app-espacio-comercial-filtros',
  imports: [FormsModule, InputTextModule, ButtonModule, Select],
  templateUrl: './espacio-comercial-filtros.component.html',
})
export class EspacioComercialFiltrosComponent {
  loading = true;
  formUtils = FormUtils;

  terminalesDropdown: any[] | undefined;
  estadosDropdown: any[] | undefined;

  filtro = '';
  estadoSeleccionado = '';
  terminalSeleccionado = '';

  ngOnInit() {
    this.terminalesDropdown = [
      { label: 'La Paz', value: 'A' },
      { label: 'El Alto', value: 'L' },
    ];

    this.estadosDropdown = [
      { label: 'ALQUILADO', value: 'A' },
      { label: 'LIBRE', value: 'L' },
    ];
  }
}
