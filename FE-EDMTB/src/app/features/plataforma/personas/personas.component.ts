import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { PersonaService } from './service/persona.service';
import { CardModule } from 'primeng/card';
import { PersonaBandeja } from './model/persona';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { IftaLabelModule } from 'primeng/iftalabel';
import { DividerModule } from 'primeng/divider';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { Skeleton } from 'primeng/skeleton';
import { PersonaModalComponent } from './ui/persona-modal/persona-modal.component';
import { Tag } from 'primeng/tag';
import { PersonasFiltrosComponent } from './ui/personas-filtros/personas-filtros.component';
import { FormUtils } from '../../../utils/form-utils';
@Component({
  selector: 'app-personas',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    TableModule,
    ConfirmDialogModule,
    FormsModule,
    InputIconModule,
    Tooltip,
    IconFieldModule,
    InputTextModule,
    FloatLabelModule,
    IftaLabelModule,
    DividerModule,
    DatePipe,
    PersonaModalComponent,
    Tag,
    Skeleton,
    ToastModule,
    PersonasFiltrosComponent,
  ],
  templateUrl: './personas.component.html',
  providers: [PersonaService, MessageService, ConfirmationService],
})
export class PersonasComponent {
  filtro = '';
  formUtils = FormUtils;
  personas!: PersonaBandeja[];
  esModalVisible = false;
  personaSeleccionada = null;
  soloLectura = false;

  page = 1;
  limit = 10;
  itemsSkeleton = Array(20);
  loading = true;

  constructor(
    private personaService: PersonaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.obtenerRegistros();
  }

  showDialog(readonly: boolean, persona?: any) {
    this.personaSeleccionada = persona;
    this.esModalVisible = true;
    this.soloLectura = readonly;
  }

  closeDialog() {
    this.esModalVisible = false;
    this.personaSeleccionada = null;
    this.soloLectura = false;
  }

  pageChange(event: any) {
    const first = event.first;
    const rows = event.rows;
    const page = first / rows + 1;
    const limit = rows;

    this.page = page;
    this.limit = limit;

    this.obtenerRegistros();
  }
  buscarPersonas(filtro: string): void {
    console.log('Buscar personas con filtro:', filtro);
    // Realiza tu lógica de búsqueda aquí
  }

  obtenerRegistros(filtro?: string) {
    this.loading = true;

    this.personaService.getPersonas(this.page, this.limit, filtro).subscribe({
      next: (data: any) => {
        this.personas = data?.data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar', err);
        this.loading = false;
      },
    });
  }
  eliminarDialog(event: Event, persona: any) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      header: 'Confirmación',
      message: 'Está seguro de eliminar el registro de empleado?',
      icon: 'pi pi-info-circle',
      rejectLabel: 'Cancel',
      rejectButtonProps: {
        label: 'Cancelar',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Eliminar',
        severity: 'danger',
      },

      accept: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Confirmed',
          detail: 'Record deleted',
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected',
        });
      },
    });
  }
}
