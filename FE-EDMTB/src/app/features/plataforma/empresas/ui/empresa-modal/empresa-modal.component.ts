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
import { DatePicker } from 'primeng/datepicker';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProgressBar } from 'primeng/progressbar';
import dayjs from 'dayjs';
import { InputTextComponent } from '../../../../../components/input-text/input-text.component';
import { EmpresaService } from '../../service/empresa.service';

@Component({
  selector: 'app-empresa-modal',
  imports: [
    Dialog,
    ButtonModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    ProgressBar,
    DatePicker,
    InputTextModule,
    Toast,
    InputTextComponent,
  ],
  templateUrl: './empresa-modal.component.html',
  providers: [MessageService],
})
export class EmpresaModalComponent {
  @Input() visible = false;
  @Input() empresa: any = null;
  @Input() readonly: boolean = false;

  formUtils = FormUtils;
  private fb = inject(FormBuilder);

  loading = true;
  formEmpresa!: FormGroup;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() actualizarBandeja = new EventEmitter();

  constructor(
    private messageService: MessageService,
    private empresaService: EmpresaService
  ) {}

  ngOnInit() {
    this.loading = false;

    this.formEmpresa = this.fb.group({
      id: new FormControl(this.empresa?.id || null),
      // TODO: Obtener los datos del usuario loggeado
      creationUser: new FormControl(1),

      razonSocial: new FormControl(
        this.empresa?.razonSocial || '',
        Validators.required
      ),
      tipoId: new FormControl(this.empresa?.tipoId || '', [
        Validators.required,
      ]),
      nroId: new FormControl(this.empresa?.nroId || '', [Validators.required]),

      repLegal: new FormControl(this.empresa?.repLegal || '', [
        Validators.required,
      ]),
      ciRepLegal: new FormControl(this.empresa?.ciRepLegal || '', [
        Validators.required,
      ]),
      fechaInicio: new FormControl(
        this.empresa?.fechaInicio
          ? dayjs(this.empresa?.fechaInicio, 'YYYY-MM-DD').toDate()
          : null,
        []
      ),
      rubro: new FormControl(this.empresa?.rubro || '', []),

      telefono: new FormControl(
        this.empresa?.telefono || '',
        Validators.required
      ),
      email: new FormControl(this.empresa?.email || '', [Validators.required]),
    });

    if (this.readonly) this.formEmpresa.disable();
  }

  guardar() {
    if (this.formEmpresa.invalid) {
      this.formEmpresa.markAllAsTouched();
      this.formEmpresa.markAsDirty();
      return;
    }

    this.loading = true;
    const formValue = this.formEmpresa.value;

    // Transformar fechaNacimiento a formato ISO (YYYY-MM-DD)
    let fechaFormateada = null;
    if (formValue.fechaInicio) {
      const fecha = new Date(formValue.fechaInicio);
      // Opcional: validar que la fecha sea válida
      if (!isNaN(fecha.getTime())) {
        fechaFormateada = fecha.toISOString().split('T')[0]; // solo fecha sin hora
      }
    }

    // Crear objeto persona con la fecha formateada
    const empresaObj = {
      ...formValue,
      fechaInicio: fechaFormateada,
    };

    this.formEmpresa.disable();

    // Actualizar
    if (empresaObj.id) {
      this.empresaService.actualizar(empresaObj).subscribe({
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
          this.formEmpresa.enable();
          console.error('Error al guardar:', err);
        },
      });
    } else {
      // Crear
      this.empresaService.crear(empresaObj).subscribe({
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
          this.formEmpresa.enable();
          console.error('Error al guardar:', err);
        },
      });
    }
  }
  onHide() {
    this.visibleChange.emit(false);
  }
}
