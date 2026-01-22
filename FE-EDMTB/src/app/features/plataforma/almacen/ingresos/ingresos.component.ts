import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ModalIngresosComponent } from './modal-ingresos/modal-ingresos.component';
import { MatTableDataSource } from '@angular/material/table';
import { IngresosService } from '../services/ingresos.service';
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
  selector: 'app-ingresos',
  templateUrl: './ingresos.component.html',
  styleUrls: ['./ingresos.component.scss'],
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
export class IngresosComponent {


  id_usuario: string = '7585';
  ingresos: any[] = [];

  constructor(
    public dialog: MatDialog,
    private http: HttpClient,
    private IngresosService: IngresosService,
    private messageService: MessageService
  ) {}

  @ViewChild('tablaIngreso') tablaIngreso: any;

  ngOnInit() {
    this.obtenerRegistroIngresos();
  }

  displayedColumns: string[] = [
    'id_ingreso_material',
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
    const modalRegisro = this.dialog.open(ModalIngresosComponent, {
      width: '75vw',
    });

    modalRegisro.componentInstance.ingresoExitoso.subscribe(() => {
      // this.toastr.success('Ingreso registrado con éxito');
      this.obtenerRegistroIngresos();
    });

    modalRegisro.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerRegistroIngresos();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });

  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tablaIngreso.filterGlobal(input.value, 'contains');
  }

  obtenerRegistroIngresos() {
    this.IngresosService.obtenerRegistroIngresos().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.ingresos = response.data;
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
    const modalUpdate = this.dialog.open(ModalIngresosComponent, {
      width: '75vw',
      data: element,
    });

    modalUpdate.componentInstance.ingresoExitoso.subscribe(() => {
      // this.toastr.success('Actualizado con éxito');
      this.obtenerRegistroIngresos();
    });

    
    modalUpdate.afterClosed().subscribe(result => {
      if (result?.success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Operación realizada',
          detail: result.message,
        });
        this.obtenerRegistroIngresos();
      } else if (result?.message) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: result.message,
        });
      }
    });

  }

  documento(id: number) {
    this.IngresosService.documento(id).subscribe({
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
