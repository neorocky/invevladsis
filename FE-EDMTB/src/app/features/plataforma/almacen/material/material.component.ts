import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { ModalMaterialComponent } from './modal-material/modal-material.component';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfirmacionComponent } from '../components/confirmacion.component';
import { MaterialService } from '../services/material.service';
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
  selector: 'app-material',
  templateUrl: './material.component.html',
  styleUrls: ['./material.component.scss'],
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
export class MaterialComponent {
  id_usuario: number = 7585;
materiales: any[] = [];
loading = false;

  constructor(
    public dialog: MatDialog,
    private MaterialService: MaterialService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.obtenerMateriales();
  }

  displayedColumns: string[] = [
    'id',
    'codigo_partida',
    'codigo_clase',
    'codigo',
    'descripcion',
    'nombre_medida',
    'proveedor',
    'stock',
    'salida',
    'actions'
  ];

  dataSource = new MatTableDataSource([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
@ViewChild('tablaMateriales') tablaMateriales: any;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

      this.dataSource.sortingDataAccessor = (item: any, property: string) => {
    switch (property) {
      case 'codigo_partida':
        return item.codigoPartida?.codigo ?? '';
      case 'codigo_clase':
        return item.codigoClase?.codigo ?? '';
      case 'nombre_medida':
        return item.unidadMedida?.nombre ?? '';
      case 'proveedor':
        return item.proveedor?.razon_social ?? '';
      default:
        return item[property];
    }
  };


    this.paginator._intl.itemsPerPageLabel = 'Elementos por página';
  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tablaMateriales.filterGlobal(input.value, 'contains');
  }

  openModalDelete(id: number) {
    const modalRegisro = this.dialog.open(ConfirmacionComponent, {
      width: '700px',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result === true) {
        const data = {
          id_material: id,
          id_usuario: this.id_usuario,
        };

      this.MaterialService.eliminarRegistro(data).subscribe(
          (response: any) => {
            if (response.statusCode === 201) {
              this.messageService.add({
                severity: 'success',
                summary: 'Operación realizada',
                detail: response.message,
              });
              this.obtenerMateriales();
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

  openModalRegister() {
    const modalRegisro = this.dialog.open(ModalMaterialComponent);

    modalRegisro.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerMateriales();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }

  openModalUpdate(element: any) {
    const modalUpdate = this.dialog.open(ModalMaterialComponent, {
      data: element,
    });

    modalUpdate.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerMateriales();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }

obtenerMateriales() {
  this.loading = true;
  this.MaterialService.obtenerRegistros().subscribe(
    response => {
      if (response.statusCode === 201) {
        this.materiales = response.data;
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
      console.error('Error al cargar materiales', error);
      this.loading = false;
    }
  );
}

}
