import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { ProveedorService } from '../../services/proveedor.service';

import { SHARED_IMPORTS } from '../../share/shared';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
@Component({
  selector: 'app-modal-registro',
  templateUrl: './modal-registro.component.html',
  styleUrls: ['./modal-registro.component.scss'],
  imports: [
    ...SHARED_IMPORTS,
    DialogModule,
    Toast
  ],
  providers: [MessageService]
})
export class ModalRegistroComponent {

  constructor(
    public dialogRef: MatDialogRef<ModalRegistroComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,

    private http: HttpClient,
    private ProveedorService: ProveedorService,
    private messageService: MessageService
  ) {
    this.dialogRef.keydownEvents().subscribe((event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.enviarDatos();
      }
    });
  }

  id_usuario: number = 7585;
  proveedorFormulario!: FormGroup;
  visible = true;
  dialogWidth: string = '50vw';

  ngOnInit() {
    this.proveedorFormulario = new FormGroup({
      razon_social: new FormControl('', Validators.required),
      nit: new FormControl('', Validators.required),
      telefono: new FormControl(''),
      direccion: new FormControl(''),
    });

    if (this.data) {
      this.dialogWidth = '35vw';
      this.proveedorFormulario.patchValue(this.data);
    }
  }

  cerrarModal() {
    this.dialogRef.close();
  }

  enviarDatos() {
    if (this.proveedorFormulario.valid) {

      if (this.data) {
        this.ProveedorService.actualizarRegistro(this.data.id_proveedor, this.proveedorFormulario.value).subscribe(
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
        this.ProveedorService.guardarRegistro(this.proveedorFormulario.value).subscribe(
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
