import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../enviroments/enviroment';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ModalSalidaComponent } from './modal-salida/modal-salida.component';
import { MatTableDataSource } from '@angular/material/table';
import { SalidasService } from '../services/salida.service';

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
  selector: 'app-salidas',
  templateUrl: './salidas.component.html',
  styleUrls: ['./salidas.component.scss'],
  imports: [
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


export class SalidasComponent {

  URL_API = environment.apiBaseUrl;
  id_usuario: string = '7585';
  tipo_usuario: number = 0;
  @ViewChild('tablaSalida') tablaSalida: any;
  salidas: any[] = [];

  constructor(
    public dialog: MatDialog,
    private http: HttpClient,
    private SalidasService: SalidasService,
    private messageService: MessageService
  ) { }


  ngOnInit() {
    this.obtenerRegistros();
  }

  displayedColumns: string[] = [
    'id',
    'fecha_ingreso',
    'nombre_opcion',
    'nombre_subopcion',
    'razon_social',
    'factura',
    'total',
    'actions'
  ];

  dataSource = new MatTableDataSource([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Elementos por página';
  }

  openModalRegister() {
    const modalRegisro = this.dialog.open(ModalSalidaComponent, {
      width: '70vw',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerRegistros();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  obtenerRegistros() {
    this.SalidasService.obtenerRegistros().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.salidas = response.data;
          console.log(this.dataSource.data);
        } else {
          // this.toastr.error(response.message, 'Ups!');
        }
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );
  }




  openModalUpdate(element: any) {
    const modalUpdate = this.dialog.open(ModalSalidaComponent, {
      width: '75vw',
      data: element,
    });

  }



  cambiar() {
    if (this.tipo_usuario == 1) {
      this.tipo_usuario = 0;
    } else {
      this.tipo_usuario = 1;
    }
  }


    documento(id: number) {
    this.SalidasService.documento(id).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        window.open(url);
      },
      error: err => {
        console.error('Error al obtener el documento preliminar:', err);
      },
    });
  }

}
