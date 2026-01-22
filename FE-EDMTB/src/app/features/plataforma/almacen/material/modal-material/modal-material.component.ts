import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { MaterialService, notDefaultValidator } from '../../services/material.service';
import { IdentificacionesService } from '../../services/identificaciones.service';
import { MatSelectChange } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { UnidadMedidaService } from '../../services/unidadMedida.service';
import { ProveedorService } from '../../services/proveedor.service';
import { MatSelectModule } from '@angular/material/select';

import { ConfirmacionRegistroComponent } from '../../components/confirmacion-registro.component';

import { SHARED_IMPORTS } from '../../share/shared';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
@Component({
  selector: 'app-modal-material',
  templateUrl: './modal-material.component.html',
  styleUrls: ['./modal-material.component.scss'],
  imports: [
    ...SHARED_IMPORTS,
    DialogModule,
    Toast
  ],
  providers: [MessageService]
})

export class ModalMaterialComponent {

  listaCodigosEntidad: any[] = [];
  listaCodigosClase: any[] = [];
  listaProveedores: any[] = [];
  listaUnidad: any[] = [];
  codigoBase: string = '';
  codigo_asignacion: string = '';

  constructor(
    public dialogRef: MatDialogRef<ModalMaterialComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,

    private http: HttpClient,
    private MaterialService: MaterialService,
    private IdentificacionesService: IdentificacionesService,
    private UnidadMedidaService: UnidadMedidaService,
    private ProveedorService: ProveedorService,
    private dialog: MatDialog,
    private messageService: MessageService
  ) {
    this.dialogRef.keydownEvents().subscribe((event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.enviarDatos();
      }
    });
  }

  materialFormulario!: FormGroup;
  visible = true;
dialogWidth: string = '50vw';

  ngOnInit() {


    this.materialFormulario = new FormGroup({
      id_codigo_partida: new FormControl('default', notDefaultValidator),
      id_codigo_clase: new FormControl('default', notDefaultValidator),
      // id_proveedor: new FormControl('default', notDefaultValidator),
      id_unidad_medida: new FormControl('default', notDefaultValidator),
      descripcion: new FormControl('', Validators.required),
      codigo: new FormControl(''),
    });

    if (this.data) {
          this.dialogWidth = '35vw';
      this.materialFormulario.patchValue(this.data);
    }

    this.IdentificacionesService.obtenerRegistros('/partida').subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaCodigosEntidad = response.data;

        } else {
          // this.toastr.error(response.message, 'Error al cargar datos');
        }
      },
      error => {
        console.error('Error al obtener datos:', error);
        // this.toastr.error('No se pudieron cargar las secciones', 'Error');
      }
    );

    this.ProveedorService.obtenerProveedores().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaProveedores = response.data;
        }
      },
      error => {
        console.error('Error al obtener datos:', error);
        // this.toastr.error('No se pudieron cargar las secciones', 'Error');
      }
    );

    this.UnidadMedidaService.obtenerRegistros().subscribe(
      response => {
        if (response.statusCode === 201) {
          this.listaUnidad = response.data;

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


  SeleccionCodigoPartida(event: MatSelectChange) {
    const idSeleccionado = event.value;

    if (idSeleccionado !== 'default') {
      const { codigo } = this.listaCodigosEntidad.find(
        c => c.id_codigo_partida === idSeleccionado
      ) || { codigo: '' };
      this.codigoBase = codigo;
      this.codigo_asignacion = codigo;

      this.IdentificacionesService.obtenerCodigosClase(idSeleccionado).subscribe({
        next: response => {
          this.listaCodigosClase = response.data;
        },
        error: err => {
          console.error('Error al obtener los códigos:', err);
        },
      });
    } else {
      this.codigoBase = '';
      this.codigo_asignacion = '';
    }
  }

  SeleccionCodigoClase(event: MatSelectChange) {
    const selectedClase = event.value;
    if (selectedClase !== 'default') {
      const { codigo } = this.listaCodigosClase.find(c => c.id_codigo_clase === selectedClase) || {
        codigo: '',
      };
      this.codigo_asignacion = `${this.codigoBase}-${codigo}`;

      this.MaterialService.cantidadMaterial(selectedClase).subscribe({
        next: response => {
          if (response.statusCode === 201) {

            const nuevoTotal = response.data+ 1;
            this.codigo_asignacion = `${this.codigo_asignacion}-${nuevoTotal}`;
            this.materialFormulario.patchValue({ codigo: nuevoTotal });
          } else {
            // this.toastr.error(response.message, 'Error al cargar datos');
          }
        },
        error: err => {
          console.error('Error al obtener los códigos:', err);
        },
      });
    } else {
      this.codigo_asignacion = this.codigoBase;
    }
  }

onTipoChange(event: Event) {
    const input = event.target as HTMLInputElement;
  const tipo = input.value;

    const partes = this.codigo_asignacion.split('-');
    if (partes.length > 2) {
      partes[partes.length - 1] = tipo;
      this.codigo_asignacion = partes.join('-');
    } else {
      // Si el código aún no tiene los tres segmentos, lo arma normalmente
      this.codigo_asignacion = `${this.codigoBase}-${tipo}`;
    }
    this.materialFormulario.patchValue({ codigo: tipo });

  // const input = event.target as HTMLInputElement;
  // const tipo = input.value;
  // // Actualiza el código que se asignará, por ejemplo:
  // if (this.codigoBase && tipo) {
  //   this.codigo_asignacion = `${this.codigoBase}-${tipo}`;
  // } else {
  //   this.codigo_asignacion = this.codigoBase;
  // }
}



  cerrarModal() {
    this.dialogRef.close();
  }

  enviarDatos() {

    
    if (this.materialFormulario.valid) {

      if (this.data) {
        const materialData = this.materialFormulario.value;


        const data = {
          // id_proveedor: materialData.id_proveedor,
          id_unidad_medida: materialData.id_unidad_medida,
          descripcion: materialData.descripcion,
        };

        this.MaterialService.actualizarMaterial(this.data.id_material, data).subscribe(
              response => {
            if (response.statusCode === 201) {
              this.dialogRef.close({ success: true, message: response.message });
            } else {
              this.dialogRef.close({ success: false, message: response.message });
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

        console.log(data);

      } else {

        const dialogReff = this.dialog.open(ConfirmacionRegistroComponent, {
          width: '450px',
          data: {
            title: '¿Confirmar registro?',
            message: 'Una vez realizado el registro, no se podrá actualizar los código asignados debido la asignación de códigos incremental'
          }
        });

        dialogReff.afterClosed().subscribe(result => {
          if (result === true) {
            this.MaterialService.registrarMaterial(this.materialFormulario.value).subscribe(
              response => {
                if (response.statusCode === 201) {
 
                  this.dialogRef.close({ success: true, message: response.message });
                } else {
                  this.dialogRef.close({ success: false, message: response.message });
                }

              },
              error => {
                this.messageService.add({
                  severity: 'error',
                  summary: 'Error',
                  detail: 'Ocurrió un error en el registro',
                });
                console.error('Error en la solicitud:', error);
              }
            );
          }
        });


      }

    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor, completa todos los campos.',
      });
    }
  }





  selectedFileName: string = '';
  previewUrl: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.selectedFileName = this.selectedFile.name;

      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }


}
