import { EspaciosComercialesService } from './../../service/espacios-comerciales.service';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { FormUtils } from '../../../../../utils/form-utils';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Select } from 'primeng/select';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProgressBar } from 'primeng/progressbar';
import { TextareaModule } from 'primeng/textarea';
import { InputTextComponent } from '../../../../../components/input-text/input-text.component';

@Component({
  selector: 'app-espacio-comercial-modal',
  imports: [
    Dialog,
    ButtonModule,
    CommonModule,
    FormsModule,
    Select,
    ReactiveFormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    ProgressBar,
    InputTextModule,
    TextareaModule,
    Toast,
    InputTextComponent,
  ],
  templateUrl: './espacio-comercial-modal.component.html',
  providers: [MessageService],
})
export class EspacioComercialModalComponent {
  @Input() visible = false;
  @Input() espacioComercial: any = null;
  @Input() readonly: boolean = false;

  formUtils = FormUtils;
  private fb = inject(FormBuilder);

  loading = true;
  estadosEspacioDropdown: any[] | undefined;
  medidorLuzDropdown: any[] | undefined;

  formEspacioComercial!: FormGroup;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() actualizarBandeja = new EventEmitter();

  constructor(
    private messageService: MessageService,
    private espacioService: EspaciosComercialesService
  ) {}

  ngOnInit() {
    this.loading = false;

    this.formEspacioComercial = this.fb.group({
      id: new FormControl(this.espacioComercial?.id || null),
      creationUser: new FormControl(1),
      terminal: new FormControl(
        this.espacioComercial?.terminal || '',
        Validators.required
      ),
      codigo: new FormControl(this.espacioComercial?.codigo || '', []),
      estado: new FormControl(this.espacioComercial?.estado || '', []),
      ubicacion: new FormControl(this.espacioComercial?.ubicacion || '', []),
      metrosCuadrados: new FormControl(
        this.espacioComercial?.metrosCuadrados || null
      ),
      nroAmbientes: new FormControl(this.espacioComercial?.nroAmbientes || ''),
      // empresa: new FormControl(this.espacioComercial?.empresa || ''),
      rubro: new FormControl(this.espacioComercial?.rubro || null),
      medidorLuz: new FormControl(this.espacioComercial?.medidorLuz || null),
      observacion1: new FormControl(
        this.espacioComercial?.observacion1 || null
      ),

      /* seguimiento: new FormControl(
        this.espacioComercial?.seguimiento || '',
        []
      ), */
    });

    if (this.readonly) this.formEspacioComercial.disable();

    this.estadosEspacioDropdown = [
      { label: 'ALQUILADO', value: 'A' },
      { label: 'LIBRE', value: 'L' },
    ];
    this.medidorLuzDropdown = [
      { label: 'SI', value: 'SI' },
      { label: 'NO', value: 'NO' },
    ];
  }

  guardar() {
    if (this.formEspacioComercial.invalid) {
      this.formEspacioComercial.markAllAsTouched();
      this.formEspacioComercial.markAsDirty();
      return;
    }

    this.loading = true;
    const formValue = this.formEspacioComercial.value;

    // Crear objeto datos formateados
    const espacioObj = {
      ...formValue,
      metrosCuadrados: Number(formValue.metrosCuadrados),
      nroAmbientes: Number(formValue.nroAmbientes),
    };

    this.formEspacioComercial.disable();

    // Actualizar
    if (espacioObj.id) {
      this.espacioService.actualizar(espacioObj).subscribe({
        next: (res) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Registro guardado correctamente',
          });

          this.loading = false;

          setTimeout(() => {
            this.visible = false; // cerrar modal o formulario
            this.actualizarBandeja.emit();
          }, 500);
        },
        error: (err) => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo guardar el registro',
          });
          this.formEspacioComercial.enable();
          console.error('Error al guardar:', err);
        },
      });
    } else {
      // Crear
      this.espacioService.crear(espacioObj).subscribe({
        next: (res) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Registro guardado correctamente',
          });

          this.loading = false;

          setTimeout(() => {
            this.visible = false; // cerrar modal o formulario
            this.actualizarBandeja.emit();
          }, 500);
        },
        error: (err) => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo guardar el registro',
          });
          this.formEspacioComercial.enable();
          console.error('Error al guardar:', err);
        },
      });
    }
  }
  onHide() {
    this.visibleChange.emit(false);
  }
}
