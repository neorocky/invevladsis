import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ModalMedidaComponent } from './modal-medida/modal-medida.component';
import { ConfirmacionComponent } from '../components/confirmacion.component';
import { UnidadMedidaService } from '../services/unidadMedida.service';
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
  selector: 'app-medida-marca',
  templateUrl: './medida-marca.component.html',
  styleUrls: ['./medida-marca.component.scss'],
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

export class MedidaMarcaComponent {

  id_usuario: number = 7585;
  unidades: any[] = [];
  loading = false;

  constructor(
    public dialog: MatDialog,
    private http: HttpClient,

    private UnidadMedidaService: UnidadMedidaService,
    private messageService: MessageService
  ) { }

  @ViewChild('tablaUnidades') tablaUnidades: any;

  ngOnInit() {
    this.obtenerMedida();
    // this.obtenerMarca();
  }

  activeTabIndex = 0;

  ColumnasMedidas: string[] = [
    'id_unidad_medida',
    'nombre',
    'actions'
  ];

  ColumnasMarca: string[] = [
    'id_marca',
    'nombre',
    'descripcion',
    'actions'
  ];

  dataMedida = new MatTableDataSource([]);
  dataMarca = new MatTableDataSource([]);

  @ViewChild('paginatorMedida') paginatorMedida!: MatPaginator;
  @ViewChild('paginatorMarca') paginatorMarca!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tablaUnidades.filterGlobal(input.value, 'contains');
  }

  ngAfterViewInit() {
    this.dataMedida.paginator = this.paginatorMedida;
    this.dataMedida.sort = this.sort;

    this.dataMarca.paginator = this.paginatorMarca;
    this.dataMarca.sort = this.sort;

    this.paginatorMedida._intl.itemsPerPageLabel = 'Elementos por página';
  }

  FiltroMedida(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataMedida.filter = filterValue.trim().toLowerCase();
  }

  openModalDelete(id: number) {
    const modalRegisro = this.dialog.open(ConfirmacionComponent, {
      width: '700px',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result === true) {
        const data = {
          id_unidad_medida: id,
          id_usuario: this.id_usuario,
        };
        this.UnidadMedidaService.eliminarRegistro(data).subscribe(
          (response: any) => {
            if (response.statusCode === 201) {
              this.messageService.add({
                severity: 'success',
                summary: 'Operación realizada',
                detail: response.message,
              });
              this.obtenerMedida();
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Ups!',
                detail: response.message,
              });
            }
          },
          error => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: error.message,
            });
            console.error('Error en la solicitud:', error);
          }
        );
      }
    });
  }


  openModalMedida() {
    const modalRegisro = this.dialog.open(ModalMedidaComponent, {
      width: '700px',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerMedida();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }


  openModalUpdateMedida(element: any) {
    const modalUpdate = this.dialog.open(ModalMedidaComponent, {
      width: '700px',
      data: element,
    });

    modalUpdate.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerMedida();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }

  obtenerMedida() {
    this.loading = true;
    this.UnidadMedidaService.obtenerRegistros().subscribe(
      response => {
        console.log(response);
        if (response.statusCode === 201) {
          this.unidades = response.data;
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: response.message,
          });
        }
        this.loading = false;
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );
  }

  cambioTab(event: any) {
    this.activeTabIndex = event.index;

    if (this.activeTabIndex === 0 && this.dataMedida.data.length === 0) {
      // this.toastr.warning('No hay registros de U.Medidas', 'Aviso');
    }
    if (this.activeTabIndex === 1 && this.dataMarca.data.length === 0) {
      // this.toastr.warning('No hay registros de Marcas', 'Aviso');
    }
  }
}
