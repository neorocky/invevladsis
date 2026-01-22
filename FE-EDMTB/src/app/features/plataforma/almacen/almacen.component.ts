import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-almacen',
  standalone: true,              // IMPORTANTE: componente independiente
  imports: [RouterModule],       // <-- aquí importa RouterModule
  templateUrl: './almacen.component.html',
  styleUrls: ['./almacen.component.scss']
})
export class AlmacenComponent {}