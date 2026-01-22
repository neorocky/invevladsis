import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { UnidadMedidaService } from '../../services/unidadMedida.service';


import { SHARED_IMPORTS } from '../../share/shared';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
@Component({
  selector: 'app-modal-medida',
  templateUrl: './modal-medida.component.html',
  styleUrls: ['./modal-medida.component.scss'],
  imports: [
    ...SHARED_IMPORTS,
    DialogModule,
    Toast
  ],
  providers: [MessageService]
})
export class ModalMedidaComponent {

  constructor(
    public dialogRef: MatDialogRef<ModalMedidaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,

    private http: HttpClient,
    private UnidadMedidaService: UnidadMedidaService,
    private messageService: MessageService
  ) {
    this.dialogRef.keydownEvents().subscribe((event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.enviarDatos();
    }
  });}

  id_usuario: number = 7585;
  medidaFormulario!: FormGroup;
  visible = true;
  dialogWidth: string = '50vw';

  ngOnInit() {
    this.medidaFormulario = new FormGroup({
      nombre: new FormControl('', Validators.required),
      id_usuario: new FormControl(this.id_usuario),
    });

    if (this.data) {
      this.dialogWidth = '35vw';
      this.medidaFormulario.patchValue(this.data);
    }
  }

  cerrarModal() {
    this.dialogRef.close();
  }

  enviarDatos() {
    if (this.medidaFormulario.valid) {
      const medidaData = this.medidaFormulario.value;
      if (this.data) {
        this.UnidadMedidaService.actualizarRegistro(this.data.id_unidad_medida, this.medidaFormulario.value).subscribe(
          (response: any) => {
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

      } else {
        this.UnidadMedidaService.guardarRegistro(this.medidaFormulario.value).subscribe(
          (response: any) => {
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

      }
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor, completa todos los campos.',
      });
    }
  }
}
