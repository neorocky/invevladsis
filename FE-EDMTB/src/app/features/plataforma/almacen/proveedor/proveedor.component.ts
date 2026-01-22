import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { ModalRegistroComponent } from './modal-registro/modal-registro.component';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfirmacionComponent } from '../components/confirmacion.component';
import { ProveedorService } from '../services/proveedor.service';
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
  selector: 'app-proveedor',
  standalone: true,
  templateUrl: './proveedor.component.html',
  styleUrls: ['./proveedor.component.scss'],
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

export class ProveedorComponent {

  id_usuario: number = 7585;
  proveedores: any[] = [];
loading = false;

  constructor(
    public dialog: MatDialog,
    private http: HttpClient,
    private ProveedorService: ProveedorService,
    private messageService: MessageService
  ) {}

  @ViewChild('tablaProveedores') tablaProveedores: any;

  ngOnInit() {
    this.obtenerProveedores();
  }
  displayedColumns: string[] = ['id_proveedor', 'razon_social', 'nit', 'telefono', 'direccion','actions'];
  
  dataSource = new MatTableDataSource([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Elementos por página';
  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tablaProveedores.filterGlobal(input.value, 'contains');
  }

  openModalDelete(id: number) {
    const modalRegisro = this.dialog.open(ConfirmacionComponent, {
      width: '700px',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result === true) {
        const data = {
          id_proveedor: id,
          id_usuario: this.id_usuario,
        };
        this.ProveedorService.eliminarRegistro(data).subscribe(
          (response: any) => {
            if (response.statusCode === 201) {
              this.messageService.add({
                severity: 'success',
                summary: 'Operación realizada',
                detail: response.message,
              });
              this.obtenerProveedores();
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
    const modalRegisro = this.dialog.open(ModalRegistroComponent, {
      width: '700px',
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerProveedores();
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
    const modalUpdate = this.dialog.open(ModalRegistroComponent, {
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
        this.obtenerProveedores();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });
  }

  obtenerProveedores() {
    this.loading = true;
    this.ProveedorService.obtenerProveedores().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.proveedores = response.data;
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

  updateRecord(updatedData: any) {
    console.log('Actualizar con datos:', updatedData);
  }
}
