import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { EmpresaService } from './service/empresa.service';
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
import { EmpresaBandeja } from './model/empresa';
import { EmpresasFiltrosComponent } from './ui/empresa-filtros/empresas-filtros.component';
import { EmpresaModalComponent } from './ui/empresa-modal/empresa-modal.component';

@Component({
  selector: 'app-empresas',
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
    Tag,
    Skeleton,
    ToastModule,
    EmpresasFiltrosComponent,
    EmpresaModalComponent,
  ],
  templateUrl: './empresas.component.html',
  providers: [EmpresaService, MessageService, ConfirmationService],
})
export class EmpresasComponent {
  filtro = '';

  formUtils = FormUtils;

  empresas!: EmpresaBandeja[];

  esModalVisible = false;
  empresaSeleccionada = null;
  soloLectura = false;

  page = 1;
  limit = 10;
  itemsSkeleton = Array(20);
  loading = false;

  constructor(
    private empresaService: EmpresaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.obtenerRegistros();
  }

  showDialog(readonly: boolean, empresa?: any) {
    this.empresaSeleccionada = empresa;
    this.esModalVisible = true;
    this.soloLectura = readonly;
  }

  closeDialog() {
    this.esModalVisible = false;
    this.empresaSeleccionada = null;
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

  obtenerRegistros(filtro?: string) {
    this.loading = true;
    this.empresaService.getEmpresas(this.page, this.limit, filtro).subscribe({
      next: (data: any) => {
        this.empresas = data?.data || [];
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
      message: 'Está seguro de eliminar el registro de empresa?',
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
