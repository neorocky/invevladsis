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
import { Select } from 'primeng/select';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProgressBar } from 'primeng/progressbar';
import dayjs from 'dayjs';
import { InputTextComponent } from '../../../../../components/input-text/input-text.component';
import { PersonaService } from '../../service/persona.service';

@Component({
  selector: 'app-persona-modal',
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
    DatePicker,
    InputTextModule,
    Toast,
    InputTextComponent,
  ],
  templateUrl: './persona-modal.component.html',
  providers: [MessageService],
})
export class PersonaModalComponent {
  @Input() visible = false;
  @Input() persona: any = null;
  @Input() readonly: boolean = false;

  formUtils = FormUtils;

  private fb = inject(FormBuilder);

  loading = true;
  estadoCivilDropdown: any[] | undefined;
  generosDropdown: any[] | undefined;
  selectedCity: any | undefined;

  formPersona!: FormGroup;
  // formPersona: FormGroup | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() actualizarBandeja = new EventEmitter();

  constructor(
    private messageService: MessageService,
    private personaService: PersonaService
  ) {}

  ngOnInit() {
    this.loading = false;

    this.formPersona = this.fb.group({
      // TODO: Obtener los datos del usuario loggeado
      id: new FormControl(this.persona?.id || null),
      creationUser: new FormControl(1),
      nombre1: new FormControl(
        this.persona?.nombre1 || '',
        Validators.required
      ),
      nombre2: new FormControl(this.persona?.nombre2 || ''),

      apellido1: new FormControl(this.persona?.apellido1 || '', []),

      apellido2: new FormControl(this.persona?.apellido2 || '', []),

      apellidoC: new FormControl(this.persona?.apellidoC || '', []),

      fechaNac: new FormControl(
        this.persona?.fechaNac
          ? dayjs(this.persona?.fechaNac, 'YYYY-MM-DD').toDate()
          : null,
        Validators.required
      ),

      nroId: new FormControl(this.persona?.nroId || '', [
        Validators.required,
        Validators.minLength(5),
      ]),

      eCivil: new FormControl(this.persona?.eCivil || ''),

      sexo: new FormControl(this.persona?.sexo || '', Validators.required),

      telefono: new FormControl(
        this.persona?.telefono || null,
        Validators.required
      ),
      email: new FormControl(this.persona?.email || null, Validators.required),

      cargo: new FormControl(this.persona?.cargo || ''),

      direccion: new FormControl(this.persona?.direccion || '', [
        Validators.required,
        Validators.minLength(10),
      ]),
    });

    if (this.readonly) this.formPersona.disable();

    this.estadoCivilDropdown = [
      { label: 'Soltero/a', value: 's' },
      { label: 'Casado/a', value: 'c' },
      { label: 'Union Libre', value: 'ul' },
      { label: 'Divorciado/a', value: 'd' },
      { label: 'Viudo/a', value: 'v' },
    ];
    this.generosDropdown = [
      { label: 'Masculino', value: 'M' },
      { label: 'Femenino', value: 'F' },
      { label: 'Otro', value: 'O' },
    ];
  }

  guardar() {
    if (this.formPersona.invalid) {
      this.formPersona.markAllAsTouched();
      this.formPersona.markAsDirty();
      return;
    }

    this.loading = true;
    const formValue = this.formPersona.value;

    // Transformar fechaNacimiento a formato ISO (YYYY-MM-DD)
    let fechaFormateada = null;
    if (formValue.fechaNac) {
      const fecha = new Date(formValue.fechaNac);
      // Opcional: validar que la fecha sea válida
      if (!isNaN(fecha.getTime())) {
        fechaFormateada = fecha.toISOString().split('T')[0]; // solo fecha sin hora
      }
    }

    // Crear objeto persona con la fecha formateada
    const persona = {
      ...formValue,
      cargo: Number(formValue.cargo),
      fechaNac: fechaFormateada,
    };

    this.formPersona.disable();

    // Actualizar
    if (persona.id) {
      this.personaService.actualizar(persona).subscribe({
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
          this.formPersona.enable();
          console.error('Error guardando persona:', err);
        },
      });
    } else {
      // Crear
      this.personaService.crear(persona).subscribe({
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
          this.formPersona.enable();
          console.error('Error guardando persona:', err);
        },
      });
    }
  }
  onHide() {
    this.visibleChange.emit(false);
  }
}
