import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-empresas-filtros',
  imports: [FormsModule, InputTextModule, ButtonModule],
  templateUrl: './empresas-filtros.component.html',
})
export class EmpresasFiltrosComponent {
  filtro = '';
  @Output() buscar = new EventEmitter<string>();

  onBuscar() {
    this.buscar.emit(this.filtro);
  }
  onLimpiar() {
    this.filtro = '';
    this.buscar.emit('');
  }
}
