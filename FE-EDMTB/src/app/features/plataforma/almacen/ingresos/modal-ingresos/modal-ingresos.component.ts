import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { MatTableDataSource } from '@angular/material/table';
import { notDefaultValidator } from '../../services/material.service';
import { ProveedorService } from '../../services/proveedor.service';
import { MaterialService } from '../../services/material.service';
import { IngresosService } from '../../services/ingresos.service';
import { ConfirmacionRegistroComponent } from '../../components/confirmacion-registro.component';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import moment from 'moment';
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
  selector: 'app-modal-ingresos',
  templateUrl: './modal-ingresos.component.html',
  styleUrls: ['./modal-ingresos.component.scss'],
  imports: [
    ...SHARED_IMPORTS,
    DialogModule,
    Toast,
    ButtonModule,
    IconFieldModule
  ],
  providers: [MessageService]
})
export class ModalIngresosComponent implements OnInit {
  listaProveedores: any[] = [];
  listaOpcion: any[] = [];
  listaUnidadesAdministrativas: any[] = [];
  materialesDataSource = new MatTableDataSource<any>([]);
  registroCompletado = false;
  listaSubOpcion: any[] = [];
  today: Date = new Date();
  id_ingreso_material!: number;
  dataMateriales: any[] = [];
  montoTotal: number = 0;
  gestionActual = new Date().getFullYear();
  estado: boolean = false;
  nitProveedor: string = '';
  displayedColumns: string[] = [
    'codigo_partida',
    'codigo_clase',
    'tipo',
    'descripcion',
    'unidad_medida',
    'cantidad',
    'precio_unitario',
    'subtotal',
    'acciones',
  ];

  @Output() ingresoExitoso = new EventEmitter<void>();

  @ViewChild('tabGroup') tabGroup!: MatTabGroup;

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ModalIngresosComponent>,
    private ProveedorService: ProveedorService,
    private MaterialService: MaterialService,
    private IngresosService: IngresosService,
    private messageService: MessageService
  ) {
    // this.dialogRef.disableClose = true;
    this.dialogRef.keydownEvents().subscribe(event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.enviarDatos();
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

  visible = true;
  dialogWidth: string = '70vw';
  selectedTabIndex = 0;
  filtroMateriales = new FormControl('');
  materialesFiltrados: Observable<any[]> = new Observable<any[]>();

  // private _filtrarMateriales(value: string): any[] {
  //   if (!this.dataMateriales) {
  //     return [];
  //   }

  //   const filterValue = value.toLowerCase();
  //   const materialesSeleccionados = this.materialesDataSource.data.map(m => m.id_material);

  //   return this.dataMateriales.filter(
  //     material =>
  //       material.descripcion.toLowerCase().includes(filterValue) &&
  //       !materialesSeleccionados.includes(material.id_material)
  //   );
  // }

  private _filtrarMateriales(value: string): any[] {
    if (!this.dataMateriales) {
      return [];
    }
  
    const filterValue = value.toLowerCase();
    const materialesSeleccionados = this.materialesDataSource.data.map(
      m => m.id_material
    );
  
    return this.dataMateriales.filter(material => {
      const textoBusqueda = `
        ${material.descripcion}
        ${material.codigo}
        ${material.codigoClase?.codigo}
        ${material.codigoPartida?.codigo}
      `.toLowerCase();
  
      return (
        textoBusqueda.includes(filterValue) &&
        !materialesSeleccionados.includes(material.id_material)
      );
    });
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
      precio_unitario: material.precio_unitario || 0,
      subtotal: material.precio_unitario || 0,
    };

    const materialesActuales = this.materialesDataSource.data;
    this.materialesDataSource.data = [...materialesActuales, nuevoMaterial];
    this.filtroMateriales.setValue('');
  }

  ngOnInit() {
    if (this.data) {

    if (this.data.id_unidad_administrativa == 0) {
      this.selectedTabIndex = 1; // ir al segundo ta
    }

      this.dialogWidth = '70vw';
      this.montoTotal = this.data.total;
this.nitProveedor = this.data?.proveedor?.nit || 0;


      if (this.data.estado == 2) {
        this.ingresoFormulario.disable();
        this.estado = true;
      }



      this.id_ingreso_material = this.data.id_ingreso_material;

      this.IngresosService.obtenerSubOpcionesIngreso(this.data.id_opcion_ingreso).subscribe({
        next: response => {
          this.listaSubOpcion = response.data;
        },
        error: err => {
          console.error('Error al obtener los códigos:', err);
        },
      });

      this.IngresosService.obtenerDetallesIngreso(this.data.id_ingreso_material).subscribe({
        next: response => {
          console.log(response);
          if (response.statusCode === 201) {
            const nuevosMateriales = response.data.map((material: any) => ({
              id_material: material.material.id_material,
              codigo_partida: material.material.codigoPartida.codigo,
              codigo_clase: material.material.codigoClase.codigo,
              tipo: material.material.codigo,
              descripcion: material.material.descripcion,
              unidad_medida: material.material.unidadMedida.nombre,
              cantidad: material.cantidad || 1,
              precio_unitario: material.precio_unitario || 0,
              subtotal: (material.cantidad || 1) * (material.precio_unitario || 0),
            }));

            this.materialesDataSource.data = nuevosMateriales;
            console.log(this.materialesDataSource.data);
          }
        },
        error: err => {
          console.error('Error al obtener los códigos:', err);
        },
      });



      // ... existing code ...

    if (this.data) {
      const fechaFactura = this.data.fecha_factura
        ? moment(this.data.fecha_factura, ['DD/MM/YYYY', 'YYYY-MM-DD']).format('YYYY-MM-DD')
        : '';

      this.ingresoFormulario.patchValue({
        ...this.data,
        fecha_factura: fechaFactura
      });
    }



      this.registroCompletado = true;
    }

    this.obtenerProveedores();
    this.obtenerOpcionesIngreso();
    this.obtenerUnidadesAdministrativas();
    this.obtenerNumeroSolicitudGestion();
  }

  ingresoFormulario = new FormGroup({
    fecha_ingreso: new FormControl(this.formatearFechaActual()),
    id_opcion_ingreso: new FormControl('default', notDefaultValidator),
    id_subopcion_ingreso: new FormControl('default', notDefaultValidator),
    id_proveedor: new FormControl('default', notDefaultValidator),
    gestion: new FormControl(String(new Date().getFullYear())),
    id_ingreso_material_gestion: new FormControl(''),

    factura: new FormControl('', Validators.required),
    fecha_factura: new FormControl('', Validators.required),
    numero_requerimiento: new FormControl({ value: 0, disabled: true }),


    codigo_proceso: new FormControl(''),
    id_unidad_administrativa: new FormControl(0),
    orden_compra: new FormControl(''),
    concepto: new FormControl(''),
  });

  fechaSeleccionada: Date | null = null;

  formatearFechaActual(): string {
    const fecha = new Date();
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`; // Ej: "09/06/2025"
  }

  cerrarModal() {
    this.dialogRef.close();
  }

  obtenerProveedores() {
    this.ProveedorService.obtenerProveedores().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaProveedores = response.data;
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

  obtenerOpcionesIngreso() {
    this.IngresosService.obtenerOpcionesIngreso().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaOpcion = response.data;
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
    this.IngresosService.obtenerNumeroSolicitudGestion(this.gestionActual).subscribe(
      response => {
        if (response.statusCode === 201) {
          const total = response.data + 1;
          this.ingresoFormulario.get('id_ingreso_material_gestion')?.setValue(total);
        } else {
          // this.toastr.error(response.message, 'Ups!');
        }
      },
      error => {
        console.error('Error al guardar la sección:', error);
      }
    );
  }


  onProveedorChange(event: MatSelectChange) {
    const proveedorSeleccionado = this.listaProveedores.find(
      proveedor => proveedor.id_proveedor === event.value
    );

    this.nitProveedor = proveedorSeleccionado?.nit || '';
    // if (proveedorSeleccionado) {
    //   this.ingresoFormulario.patchValue({
    //     nit: proveedorSeleccionado.nit || '',
    //   });
    // } else {
    //   this.ingresoFormulario.patchValue({
    //     nit: '',
    //   });
    // }
  }

  onTipoIngresoChange(event: MatSelectChange) {
    this.IngresosService.obtenerSubOpcionesIngreso(event.value).subscribe({
      next: response => {
        this.listaSubOpcion = response.data;
      },
      error: err => {
        console.error('Error al obtener los códigos:', err);
      },
    });

    this.ingresoFormulario.get('nit')?.value;


  }



  enviarDatos() {
    const formValues = this.ingresoFormulario.getRawValue();
    // Formatear fecha
    const fechaFormateada = formValues.fecha_ingreso
      ? moment(formValues.fecha_ingreso).format('YYYY-MM-DD')
      : null;

  const fechaFacturaFormateada = formValues.fecha_factura
    ? moment(formValues.fecha_factura).format('YYYY-MM-DD')
    : null;

    const datosFinales = {
      ...formValues,
      fecha_ingreso: fechaFormateada,
      fecha_factura: fechaFacturaFormateada,
    };

    // Validar campos básicos
    if (
      !datosFinales.fecha_ingreso ||
      !datosFinales.fecha_factura ||
      !datosFinales.factura ||
      !datosFinales.id_opcion_ingreso ||
      !datosFinales.id_subopcion_ingreso ||
      datosFinales.id_unidad_administrativa == 0 ||
      datosFinales.id_proveedor === 'default'
    ) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Error de validación',
        detail: 'Por favor, complete los campos básicos requeridos',
      });

      return;
    }

    const tipoIngreso = Number(datosFinales.id_opcion_ingreso);

    // Validar campos según tipo de ingreso
    if (tipoIngreso === 1) {
      if (
        !datosFinales.codigo_proceso?.trim() ||
        !datosFinales.orden_compra?.trim()
      ) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Error de validación',
          detail: 'Complete todos los campos requeridos para ingreso por compra',
        });

        return;
      }
      datosFinales.concepto = '';
    } else if (tipoIngreso === 2) {
      if (!datosFinales.concepto?.trim()) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Error de validación',
          detail: 'Complete todos los campos requeridos para ingreso directo',
        });
        return;
      }
      datosFinales.codigo_proceso = '';
      datosFinales.orden_compra = '';
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Error de validación',
        detail: 'Tipo de ingreso no válido',
      });
      return;
    }

    // Preparar datos finales para envío
    // const datosProcesados = this.data
    //   ? {
    //     ...datosFinales,
    //     id_ingreso_material: this.data.id_ingreso_material,
    //   }
    //   : formValues;
    
    const datosProcesados = formValues;

    // Mostrar diálogo de confirmación
    const dialogRef = this.dialog.open(ConfirmacionRegistroComponent, {
      width: '450px',
      data: {
        title: this.data ? 'Confirmar actualización' : 'Confirmar registro',
        message: 'Verifique si los datos son correctos antes de continuar',
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        console.log(datosProcesados);

        const operacion = this.data
          ? this.IngresosService.actualizarIngreso(this.data.id_ingreso_material, datosProcesados)
          : this.IngresosService.registrarIngreso(datosProcesados);

        operacion.subscribe({
          next: response => {
            console.log(response);
            if (response.statusCode === 201) {
              if (response.data && Object.keys(response.data).length > 0) {
                this.id_ingreso_material = response.data.id_ingreso_material;
              } else {
                console.warn('La respuesta no contiene datos');
              }

              this.ingresoExitoso.emit();
              this.messageService.add({
                severity: 'success',
                summary: 'Operación realizada',
                detail: response.message,
              });
              if (!this.data) {
                this.registroCompletado = true;
                this.tabGroup.selectedIndex = 1;
              }
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: response.message
              });
            }
          },
          error: err => {
            console.error('Error en la operación:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Ocurrió un error al procesar la solicitud'
            });
          },
        });
      }
    });
  }

  onTabChange(event: any) {
    if (event.index === 1) {
      // Si cambia al segundo tab (Detalles ingreso)
      this.MaterialService.obtenerRegistros().subscribe(
        response => {
          if (response.statusCode === 201) {
            this.dataMateriales = response.data;
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: response.message
            });
          }
        },
        error => {
          console.error('Error al guardar la sección:', error);
        }
      );
    }
  }

  eliminarMaterial(material: any) {
    const index = this.materialesDataSource.data.findIndex(
      item => item.id_material === material.id_material
    );

    if (index > -1) {
      const materialesActuales = this.materialesDataSource.data;
      materialesActuales.splice(index, 1);
      this.materialesDataSource.data = [...materialesActuales];
      this.calcularTotal();
    }
  }

  actualizarSubtotal(element: any) {
    element.subtotal = element.cantidad * element.precio_unitario;
    this.calcularTotal();
  }

  calcularTotal() {
    const total = this.materialesDataSource.data.reduce((sum, item) => sum + item.subtotal, 0);
    this.montoTotal = parseFloat(total.toFixed(2));
  }

  finalizarSolicitud() {
    if (this.materialesDataSource.data.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'No hay materiales en la lista para finalizar'
      });
      return;
    }

    //   const tieneCantidadOPrecioInvalido = this.materialesDataSource.data.some(
    //   material => 
    //     !Number(material.precio_unitario) || // invalida si 0, null, undefined, ''
    //     !Number(material.cantidad)           // invalida si 0, null, undefined, ''
    // );

    // if (tieneCantidadOPrecioInvalido) {
    //   this.messageService.add({
    //     severity: 'warn',
    //     summary: 'Advertencia',
    //     detail: 'Existen materiales con cantidad o precio unitario vacío o igual a 0'
    //   });
    //   return;
    // }

    const detallesIngreso = {
      id_ingreso_material: this.id_ingreso_material,
      materiales: this.materialesDataSource.data.map(material => ({
        id_material: material.id_material,
        cantidad: material.cantidad,
        precio_unitario: material.precio_unitario,
        subtotal: material.subtotal,
      })),
      total: this.montoTotal,
    };

    const dialogRef = this.dialog.open(ConfirmacionRegistroComponent, {
      width: '450px',
      data: {
        title: 'Confirmar Finalización',
        message:
          'Una vez finalizada la solicitud, los datos y materiales ingresados no podrán ser modificados',
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.IngresosService.finalizarSolicitud(detallesIngreso).subscribe({
          next: response => {
            if (response.statusCode === 201) {
              this.dialogRef.close({ success: true, message: response.message });
            } else {
              this.dialogRef.close({ success: false, message: response.message });
            }
          },
          error: err => {
            console.error('Error al obtener los códigos:', err);
          },
        });
      }
    });
  }


  onUnidadSeleccionada(event: MatSelectChange) {
    console.log('ID seleccionada:', event.value);
    const data = {
      "gestion": new Date().getFullYear(),
      "id_unidad_administrativa": event.value
    }
    console.log(data);
    this.IngresosService.totalSolicitudesIngreso(data).subscribe({
      next: response => {
        if (response.statusCode === 201) {
          const total = response.data + 1;
          this.ingresoFormulario.get('numero_requerimiento')?.setValue(total);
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


  validarInputDecimal(event: KeyboardEvent, value: any): void {
    const input = value?.toString() || '';
    const key = event.key;

    if (key === '.' && input.includes('.')) {
      event.preventDefault();
    }

    const decimalPart = input.split('.')[1];
    if (decimalPart && decimalPart.length >= 2 && /^[0-9]$/.test(key)) {
      event.preventDefault();
    }
  }

  docPreliminar(id: number) {
    console.log(this.materialesDataSource.data);
    const items = this.materialesDataSource.data;
    this.IngresosService.documentoPreliminar(id, items).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        window.open(url); // 👈 abre en nueva pestaña
      },
      error: err => {
        console.error('Error al obtener el documento preliminar:', err);
      },
    });
  }
}
