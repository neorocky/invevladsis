import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { MatTableDataSource } from '@angular/material/table';
import { notDefaultValidator } from '../../services/material.service';
import { MaterialService } from '../../services/material.service';
import { IngresosService } from '../../services/ingresos.service';
import { SalidasService } from '../../services/salida.service';
import { ConfirmacionRegistroComponent } from '../../components/confirmacion-registro.component';

import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import * as moment from 'moment';
import { MatTabGroup } from '@angular/material/tabs';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';


import { SHARED_IMPORTS } from '../../share/shared';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';

@Component({
  selector: 'app-modal-salida',
  templateUrl: './modal-salida.component.html',
  styleUrls: ['./modal-salida.component.scss'],
  imports: [
    ...SHARED_IMPORTS,
    DialogModule,
    Toast,
    ButtonModule,
    IconFieldModule
  ],
  providers: [MessageService]
})
export class ModalSalidaComponent {

  dataMateriales: any[] = [];
  materialesDataSource = new MatTableDataSource<any>([]);
  estado: boolean = false;
  listaUnidadesAdministrativas: any[] = [];

  displayedColumns: string[] = [
    'codigo_partida',
    'codigo_clase',
    'tipo',
    'descripcion',
    'unidad_medida',
    'cantidad',
    'total_almacen',
    'total_saldo',
    'acciones',
  ];

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ModalSalidaComponent>,
    private MaterialService: MaterialService,
    private IngresosService: IngresosService,
    private SalidasService: SalidasService,
    private messageService: MessageService
  ) {

    this.dialogRef.keydownEvents().subscribe(event => {
      if (event.key === 'Enter') {
        event.preventDefault();
      }
    });

    this.materialesFiltrados = this.filtroMateriales.valueChanges.pipe(
      startWith(''),
      map(value => {
        if (typeof value === 'string') {
          return this._filtrarMateriales(value);
        }
        return this._filtrarMateriales('');
      })
    );
  }

  gestionActual = new Date().getFullYear();
  nRequerimientoUnidad: number = 10;
  salidaFormulario!: FormGroup;
  dialogWidth: string = '70vw';
  visible = true;

  ngOnInit() {


    this.salidaFormulario = new FormGroup({
      fecha_salida: new FormControl(this.formatearFechaActual()),
      destino: new FormControl('', Validators.required),
      id_unidad_administrativa: new FormControl(0),
      n_requerimiento_unidad: new FormControl({ value: 0, disabled: true }),
      n_requerimiento_gestion: new FormControl(''),
      gestion: new FormControl(String(new Date().getFullYear())),
    });


    this.MaterialService.obtenerRegistros().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.dataMateriales = response.data;
        } else {
          // this.toastr.error(response.message, 'Ups!');
        }
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );

    if (this.data) {

      this.SalidasService.obtenerDetallesSalida(this.data.id_salida_material).subscribe({
        next: response => {
          console.log(response);
          if (response.statusCode === 201) {
            const nuevosMateriales = response.data.map((material: any) => ({
              id_material: material.id_material,
              codigo_partida: material.material.codigoPartida.codigo,
              codigo_clase: material.material.codigoClase.codigo,
              tipo: material.material.codigo,
              descripcion: material.material.descripcion,
              unidad_medida: material.material.unidadMedida.nombre,
              cantidad: material.cantidad_solicitada,
              total_almacen: material.total_almacen,
              subtotal: material.total_saldo,
            }));

            this.materialesDataSource.data = nuevosMateriales;
            console.log(this.materialesDataSource.data);
          } else {
            // this.toastr.error(response.message, 'Ups!');
          }
        },
        error: err => {
          console.error('Error al obtener los códigos:', err);
        },
      });


      this.salidaFormulario.patchValue(this.data);
      this.salidaFormulario.disable();
      this.estado = true;
    }

    this.obtenerUnidadesAdministrativas();
    this.obtenerNumeroSolicitudGestion();
  }

  formatearFechaActual(): string {
    const fecha = new Date();
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  filtroMateriales = new FormControl('');
  materialesFiltrados: Observable<any[]> = new Observable<any[]>();

  private _filtrarMateriales(value: string): any[] {
    if (!this.dataMateriales) {
      return [];
    }

    const filterValue = value.toLowerCase();
    const materialesSeleccionados = this.materialesDataSource.data.map(m => m.id_material);

    return this.dataMateriales.filter(
      material =>
        material.descripcion.toLowerCase().includes(filterValue) &&
        !materialesSeleccionados.includes(material.id_material)
    );
  }

  seleccionarMaterial(event: any) {
    const material = event.option.value;
    const nuevoMaterial = {
      id_material: material.id_material,
      codigo_partida: material.codigoPartida.codigo,
      codigo_clase: material.codigoClase.codigo,
      tipo: material.codigo,
      descripcion: material.descripcion,
      unidad_medida: material.unidadMedida.nombre,
      cantidad: 1,
      total_almacen: material.total_ingreso - material.total_salida,
      subtotal: material.total_ingreso - material.total_salida - 1,
    };

    const materialesActuales = this.materialesDataSource.data;
    this.materialesDataSource.data = [...materialesActuales, nuevoMaterial];
    this.filtroMateriales.setValue('');
  }

  eliminarMaterial(material: any) {
    const index = this.materialesDataSource.data.findIndex(
      item => item.id_material === material.id_material
    );

    if (index > -1) {
      const materialesActuales = this.materialesDataSource.data;
      materialesActuales.splice(index, 1);
      this.materialesDataSource.data = [...materialesActuales];
    }
  }

  cerrarModal() {
    this.dialogRef.close();
  }

  actualizarSaldo(element: any) {
    element.cantidad = Number(element.cantidad);
    if (!element.cantidad || element.cantidad < 1) {
      element.cantidad = 1;
    }

    if (element.cantidad > element.total_almacen) {
      setTimeout(() => {
        element.cantidad = element.total_almacen;
        element.subtotal = element.total_almacen - element.cantidad;
      }, 0);
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'La cantidad no puede superar el stock en almacén.',
      });

    }

    element.subtotal = element.total_almacen - element.cantidad;
  }

  enviarDatos() {
    this.salidaFormulario.markAllAsTouched();
    if (this.salidaFormulario.valid) {
      if (this.materialesDataSource.data.length === 0) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Advertencia',
          detail: 'No hay materiales en la lista para finalizar'
        });
        return;
      }

      // const tieneCantidadOPrecioInvalido = this.materialesDataSource.data.some(
      //   material =>
      //     material.cantidad === null ||
      //     material.cantidad === undefined ||
      //     material.cantidad === '' ||      // vacío
      //     material.cantidad === 0
      // );

      // if (tieneCantidadOPrecioInvalido) {
      //   this.messageService.add({
      //     severity: 'warn',
      //     summary: 'Advertencia',
      //     detail: 'La cantidad solicitada no puede ser 0 o vacío'
      //   });
      //   return;
      // }

      const detallesIngreso = {
        ...this.salidaFormulario.getRawValue(),
        materiales: this.materialesDataSource.data.map(material => ({
          id_material: material.id_material,
          cantidad_solicitada: material.cantidad,
          total_almacen: material.total_almacen,
          total_saldo: material.subtotal,
        }))
      };

      console.log(detallesIngreso);
      const dialogReff = this.dialog.open(ConfirmacionRegistroComponent, {
        width: '450px',
        data: {
          title: 'Confirmar solicitud',
          message: 'Una vez realizado la solicitud, está se enviará al responsable de almacén y se registrará en tu historial'
        }
      });

      dialogReff.afterClosed().subscribe(result => {
        if (result === true) {
          this.SalidasService.registrarSalida(detallesIngreso).subscribe(
            response => {
              if (response.statusCode === 201) {
                this.dialogRef.close({ success: true, message: response.message });
              } else {
                this.dialogRef.close({ success: false, message: response.message });
              }
            },
            error => {
              console.error('Error al guardar la sección:', error);
            }
          );
        }
      });

    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor, completa todos los campos.'
      });
    }
  }

  onUnidadSeleccionada(event: MatSelectChange) {
    console.log('ID seleccionada:', event.value);
    const data = {
      "gestion": new Date().getFullYear(),
      "id_unidad_administrativa": event.value
    }

    this.SalidasService.totalSolicitudesSalidaUnidad(data).subscribe({
      next: response => {
        if (response.statusCode === 201) {
          const total = response.data + 1;
          this.salidaFormulario.get('n_requerimiento_unidad')?.setValue(total);
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error al cargar datos',
            detail: response.message
          });
        }
      },
      error: err => {
        console.error('Error al obtener los códigos:', err);
      },
    });

  }

  obtenerUnidadesAdministrativas() {
    this.IngresosService.obtenerUnidadesAdministrativas().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaUnidadesAdministrativas = response.data;
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: response.message,
          });
        }
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );
  }

  obtenerNumeroSolicitudGestion() {
    this.SalidasService.totalSolicitudesSalidaGestion(this.gestionActual).subscribe(
      response => {
        if (response.statusCode === 201) {
          const total = response.data + 1;
          this.salidaFormulario.get('n_requerimiento_gestion')?.setValue(total);
        } else {
          // this.toastr.error(response.message, 'Ups!');
        }
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );
  }

  blockInvalidKeys(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '+', '-'];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  }

    docPreliminar() {
  const items = this.materialesDataSource.data;
  const formValues = this.salidaFormulario.getRawValue();
  console.log(items);
  console.log(formValues);
  this.SalidasService.documentoPreliminar(formValues, items).subscribe({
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