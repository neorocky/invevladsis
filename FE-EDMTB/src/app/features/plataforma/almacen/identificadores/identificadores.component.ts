import { Component } from '@angular/core';
import { RegistrosComponent } from './registros/registros.component';
import { delay } from 'rxjs';
import { SHARED_IMPORTS } from '../share/shared';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { IconFieldModule } from 'primeng/iconfield';
import { Tooltip } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-identificadores',
  templateUrl: './identificadores.component.html',
  styleUrls: ['./identificadores.component.scss'],
  imports: [
    RegistrosComponent, // <-- Aquí lo incluyes
    ...SHARED_IMPORTS,
    CardModule,
    ButtonModule,
    DividerModule,
    InputIconModule,
    InputTextModule,
    TableModule,
    IconFieldModule,
    Tooltip,
    Toast
  ],
  providers: [MessageService]
})
export class IdentificadoresComponent {
  selectedTabIndex = 0;

  constructor(

    private messageService: MessageService
  ) {}


  mostrarAviso(tipo: string) {
    if (tipo === 'partida') {
      // this.toastr.warning('No hay registros de código de partidas', 'Aviso');
    } else if (tipo === 'clase') {
      // this.toastr.warning('No hay registros de código de clase', 'Aviso');
    }
  }

}
