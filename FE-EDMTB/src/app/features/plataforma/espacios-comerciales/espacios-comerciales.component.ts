import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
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

import { Tag } from 'primeng/tag';

import { FormUtils } from '../../../utils/form-utils';
import { EspaciosComercialesService } from './service/espacios-comerciales.service';
import { EspacioBandeja } from './model/espacio-comercial';
import { EspacioComercialFiltrosComponent } from './ui/espacio-comercial-filtros/espacio-comercial-filtros.component';
import { EspacioComercialModalComponent } from './ui/espacio-comercial-modal/espacio-comercial-modal.component';

@Component({
  selector: 'app-espacios-comerciales',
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
    Tag,
    Skeleton,
    ToastModule,
    EspacioComercialFiltrosComponent,
    EspacioComercialModalComponent,
  ],
  templateUrl: './espacios-comerciales.component.html',
  providers: [EspaciosComercialesService, MessageService, ConfirmationService],
})
export class EspaciosComercialesComponent {
  filtro = '';
  formUtils = FormUtils;

  espaciosComerciales!: EspacioBandeja[];

  esModalVisible = false;
  espacioSeleccionado = null;
  soloLectura = false;

  page = 1;
  limit = 10;
  itemsSkeleton = Array(20);
  loading = false;

  constructor(
    private espaciosComercialesService: EspaciosComercialesService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.obtenerRegistros();
  }

  showDialog(readonly: boolean, espacioComercial?: any) {
    this.espacioSeleccionado = espacioComercial;
    this.esModalVisible = true;
  }

  closeDialog() {
    this.esModalVisible = false;
    this.espacioSeleccionado = null;
  }

  pageChange(event: any) {
    const first = event.first; // índice del primer registro
    const rows = event.rows; // filas por página
    const page = first / rows + 1;
    const limit = rows;

    // Guarda los valores si quieres usarlos en el template
    this.page = page;
    this.limit = limit;
    console.log('Página:', page, 'Límite:', limit);
  }

  obtenerRegistros() {
    this.loading = true;
    this.espaciosComercialesService
      .getEspacio(this.page, this.limit)
      .subscribe({
        next: (data: any) => {
          this.espaciosComerciales = data?.data || [];
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al cargar espacios', err);
          this.loading = false;
        },
      });
  }
  eliminarDialog(event: Event, persona: any) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      header: 'Confirmación',
      message: 'Está seguro de eliminar el espacio comercial?',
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
