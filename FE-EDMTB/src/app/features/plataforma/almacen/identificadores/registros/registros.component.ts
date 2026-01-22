import { Component, Input, EventEmitter, Output, ViewChild, AfterViewInit } from '@angular/core';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IdentificacionesService } from '../../services/identificaciones.service';

import { ConfirmacionComponent } from '../../components/confirmacion.component';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { SHARED_IMPORTS } from '../../share/shared';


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
  standalone: true, // << Esto es lo importante
  selector: 'app-registros',
  templateUrl: './registros.component.html',
  styleUrls: ['./registros.component.scss'],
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

export class RegistrosComponent {
  @Output() sinRegistros = new EventEmitter<boolean>();
  @Input() RegistroTitulo: string = '';
  @Input() ListadoTitutlo: string = '';
  @Input() rutaObtencion: string = '';
  @Input() funcionExtra?: boolean = false;
  @Input() nombreId!: string;

  dataSource = new MatTableDataSource<any>();
  registroEdicion: boolean = false;
  idRegistro: number = 0;
  activeTabIndex: number = 0;
  dataRegistros = new MatTableDataSource([]);
  listaCodigosEntidad: any[] = [];
  campoTabla: string = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    public dialog: MatDialog,
    private fb: FormBuilder,
    private identificacionesService: IdentificacionesService,
    private messageService: MessageService
  ) {}

  id_usuario: number = 7585;
  seccionForm!: FormGroup;

  ngOnInit(): void {

    this.seccionForm = new FormGroup({
      codigo: new FormControl('', [Validators.required, Validators.pattern(/^\d{1,6}$/)]),
      descripcion: new FormControl('', Validators.required),
      id_codigo_partida: new FormControl(null),
      id_usuario: new FormControl(this.id_usuario),
    });

    if (this.funcionExtra) {
      this.seccionForm.get('id_codigo_partida')?.setValidators(Validators.required);
      this.seccionForm.get('id_codigo_partida')?.updateValueAndValidity();
    }

    this.obtenerRegistros();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Elementos por página';
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  guardarRegistro(): void {
    if (this.seccionForm.invalid) return;

    // this.identificacionesService.VerificarCodigo("sad").subscribe(
    //   response => {
    //     if (response.statusCode === 201) {

    //     } else {
    //       this.toastr.error(response.message, 'Error al cargar datos');
    //     }
    //   },
    //   error => {
    //     console.error('Error al obtener datos:', error);
    //     this.toastr.error('No se pudieron cargar las secciones', 'Error');
    //   }
    // );
      const formValue = this.seccionForm.value;
      formValue.codigo = Number(formValue.codigo);
      formValue.id_codigo_partida = Number(formValue.id_codigo_partida);

    if (this.registroEdicion) {
      this.registroEdicion = false;

      this.identificacionesService.actualizarRegistro(formValue, this.rutaObtencion, this.idRegistro).subscribe(
          response => {
            if (response.statusCode === 201) {
              this.messageService.add({
                severity: 'success',
                summary: 'Operación realizada',
                detail: response.message,
              });
              this.seccionForm.reset();
              this.seccionForm.get('id_usuario')?.setValue(this.id_usuario);
              this.obtenerRegistros();
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Ups!',
                detail: response.message,
              });
            }
          },
          error => {
            console.error('Error al guardar la sección:', error);
          }
        );
    } else {
      this.identificacionesService.guardarRegistro(formValue, this.rutaObtencion).subscribe(
        response => {
          if (response.statusCode === 201) {
            this.messageService.add({
              severity: 'success',
              summary: 'Operación realizada',
              detail: response.message,
            });
            this.seccionForm.reset();
            this.seccionForm.get('id_usuario')?.setValue(this.id_usuario);
            this.obtenerRegistros();
          } else if(response.statusCode === 409){
            this.messageService.add({
              severity: 'warn',
              summary: 'Ups!',
              detail: response.message,
            });
          }else { 
            this.messageService.add({
              severity: 'error',
              summary: 'Ups!',
              detail: response.message,
            });
          }
        },
        error => {
          console.error('Error al guardar la sección:', error);
        }
      );
    }
  }

  obtenerRegistros(): void {
    if (this.funcionExtra) {
      this.identificacionesService.obtenerRegistros('/partida').subscribe(
        response => {
          if (response.statusCode === 201) {
            this.listaCodigosEntidad = response.data;
          } else {
            // this.toastr.error(response.message, 'Error al cargar códigos de partidas');
          }
        },
        error => {
          console.error('Error al obtener las secciones:', error);
          // this.toastr.error('No se pudieron cargar las secciones', 'Error');
        }
      );
    }
  
    this.identificacionesService.obtenerRegistros(this.rutaObtencion).subscribe(
      response => {
        if (response.statusCode === 201) {
          this.dataRegistros.data = response.data;
  
          if (this.dataRegistros.data.length === 0) {
            this.sinRegistros.emit(true);
          } else {
            this.dataSource.data = response.data;
          }
        } else {
          // this.toastr.error(response.message, 'Error al cargar datos');
        }
      },
      error => {
        console.error('Error al obtener datos:', error);
        // this.toastr.error('No se pudieron cargar las secciones', 'Error');
      }
    );
  }
  

  editarSeccion(campo: string, seccion: any): void {
    this.campoTabla = campo;

    this.seccionForm.patchValue({
      id_codigo_partida: seccion.id_codigo_partida,
      codigo: seccion.codigo,
      descripcion: seccion.descripcion,
    });

    this.idRegistro = seccion[campo];
    this.registroEdicion = true;
  }

  eliminarRegistro(nombreCampo: string, id: number) {
    const modalRegisro = this.dialog.open(ConfirmacionComponent, {
      width: '700px',
    });

    const eliminarRegistro = {
      [nombreCampo]: id,
      id_usuario: this.id_usuario,
    };

    modalRegisro.afterClosed().subscribe(result => {
      if (result === true) {
        this.identificacionesService
          .eliminarRegistro(eliminarRegistro, this.rutaObtencion)
          .subscribe(
            response => {
              if (response.statusCode === 201) {
                this.messageService.add({
                  severity: 'success',
                  summary: 'Operación realizada',
                  detail: response.message,
                });
                this.obtenerRegistros();
              } else {
                this.messageService.add({
                  severity: 'error',
                  summary: 'Ups!',
                  detail: response.message,
                });
              }
            },
            error => {
              console.error('Error al guardar la sección:', error);
            }
          );
      }
    });
  }

  limpiar() {
    this.registroEdicion = false;
    this.seccionForm.reset();
    this.seccionForm.get('id_usuario')?.setValue(this.id_usuario);
  }
}
