import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as echarts from 'echarts';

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

import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { FormsModule } from '@angular/forms';
import { MaterialService } from '../services/material.service';
import { MultiSelectModule } from 'primeng/multiselect';


@Component({
  selector: 'app-dashboard-almacen',
  templateUrl: './dashboard-almacen.component.html',
  styleUrl: './dashboard-almacen.component.scss',
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    DividerModule,
    InputIconModule,
    InputTextModule,
    TableModule,
    IconFieldModule,
    Tooltip,
    Toast,
    DropdownModule,   // <-- Agrega esto
    CalendarModule,   // <-- Agrega esto
    FormsModule,
    MultiSelectModule
  ],
    providers: [MessageService]
})

export class DashboardAlmacenComponent implements AfterViewInit {

  constructor(
    private MaterialService: MaterialService,
    private messageService: MessageService
  ) {}
  
  @ViewChild('graficoSolicitudIngreso') graficoSolicitudIngreso!: ElementRef;
  @ViewChild('graficoSolicitudSalida') graficoSolicitudSalida!: ElementRef;
  @ViewChild('graficoTipoIngreso') graficoTipoIngreso!: ElementRef;
  @ViewChild('graficoMateriales') graficoMateriales!: ElementRef;
  // @ViewChild('graficoRadar') graficoRadarRef!: ElementRef;
  
  tipoReporte: string = '';
  materiales: any[] = []; // Llena esto con tus materiales
  materialSeleccionado: any;

  fechaInicio: Date = new Date();
  fechaFin: Date = new Date();
  fechaFinExistencia: Date = new Date();
  fechaActual: Date = new Date();
  primerDiaAnio: Date = new Date(new Date().getFullYear(), 0, 1);
  dashboardIngreso: any[] = [];
  dashboardTipoIngreso: any[] = [];
  dashboardMateriales: any[] = [];


  ngAfterViewInit(): void {
    this.cargarGraficoIngreso();
    this.cargarGraficoSalida();
    this.cargarGraficoTipoIngreso();
    this.cargarGraficoMateriales();
    // this.cargarGraficoLinea();
    // this.cargarGraficoRadar();
  }

  ngOnInit() {
    const hoy = new Date();
    this.fechaInicio = new Date(hoy.getFullYear(), 0, 1); // 1 de enero del año actual
    this.fechaFin = hoy; // Fecha actual
    this.obtenerMateriales();
  }


private formatDate(date?: Date): string | null {
  return date ? date.toISOString().slice(0, 10) : null;
}
  
tomaInventario() {
  const reporte: any = {

    fechaInicio: this.formatDate(this.fechaInicio),
    fechaFin: this.formatDate(this.fechaFin)
  };

    this.MaterialService.tomaInventario(reporte).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        window.open(url);
      },
      error: err => {
        console.error('Error al obtener el documento preliminar:', err);
      },
    });
}

existenciasActuales() {
  const reporte: any = {
    fechaFin: this.formatDate(this.fechaFinExistencia)
  };

    this.MaterialService.existenciaActuales(reporte).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        window.open(url);
      },
      error: err => {
        console.error('Error al obtener el documento preliminar:', err);
      },
    });
}


kardex() {
  if (!this.materialSeleccionado) {
          this.messageService.add({
            severity: 'warn',
            summary: 'Sugerencia',
            detail: 'Debes seleccionar un item',
          });
    return;
  }

  const reporte = { id_material: this.materialSeleccionado }; // enviar id_material

  this.MaterialService.kardex(reporte).subscribe({
    next: (response: Blob) => {
      const blob = new Blob([response], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      window.open(url);
    },
    error: err => {
      console.error('Error al obtener el documento preliminar:', err);
    },
  });
}


// generarReporte() {
//   const formatDate = (date: Date) =>
//     date ? date.toISOString().slice(0, 10) : null;

//   const reporte: any = {
//     tipoReporte: this.tipoReporte,
//     fechaInicio: formatDate(this.fechaInicio),
//     fechaFin: formatDate(this.fechaFin)
//   };

//   if (this.tipoReporte == '3') {
//     reporte.materiales = Array.isArray(this.materialSeleccionado)
//       ? this.materialSeleccionado
//       : [this.materialSeleccionado];
//   }

//     this.MaterialService.generarReporte(reporte).subscribe({
//       next: (response: Blob) => {
//         const blob = new Blob([response], { type: 'application/pdf' });
//         const url = window.URL.createObjectURL(blob);
//         window.open(url);
//       },
//       error: err => {
//         console.error('Error al obtener el documento preliminar:', err);
//       },
//     });
// }

  cargarGraficoIngreso(): void {
  const anioActual = new Date().getFullYear();
  this.MaterialService.dashboardIngreso(anioActual).subscribe({
    next: response => {
      this.dashboardIngreso = response.data;

      // Extraer los datos del servicio
      const nombresUnidades = this.dashboardIngreso.map((u: any) => u.abreviacion);
      const conteos = this.dashboardIngreso.map((u: any) => u.conteo);

      // Inicializar el gráfico
      const chart = echarts.init(this.graficoSolicitudIngreso.nativeElement);
      chart.setOption({
        title: { text: 'Unidades con más solicitudes de ingreso' },
        tooltip: { trigger: 'axis' },
        xAxis: {
          type: 'category',
          data: nombresUnidades, // opcional: inclina etiquetas si son largas
        },
        yAxis: { type: 'value', minInterval: 1 },
        series: [{
          name: 'Cantidad',
          type: 'bar',
          data: conteos,
          itemStyle: {
            color: '#545dc6ff', // color de las barras
          },
        }],
      });
    },
    error: err => {
      console.error('Error al obtener los datos del dashboard:', err);
    },
  });
  }

  cargarGraficoSalida(): void {
  const anioActual = new Date().getFullYear();
  this.MaterialService.dashboardSalida(anioActual).subscribe({
    next: response => {
      this.dashboardIngreso = response.data;

      const nombresUnidades = this.dashboardIngreso.map((u: any) => u.abreviacion);
      const conteos = this.dashboardIngreso.map((u: any) => u.conteo);

      const chart = echarts.init(this.graficoSolicitudSalida.nativeElement);
      chart.setOption({
        title: { text: 'Unidades con más solicitudes de Salidas' },
        tooltip: { trigger: 'axis' },
        xAxis: {
          type: 'category',
          data: nombresUnidades,
        },
        yAxis: { type: 'value', minInterval: 1 },
        series: [{
          name: 'Cantidad',
          type: 'bar',
          data: conteos,
          itemStyle: {
            color: '#5489c6ff',
          },
        }],
      });
    },
    error: err => {
      console.error('Error al obtener los datos del dashboard:', err);
    },
  });
  }

cargarGraficoTipoIngreso(): void {
  const anioActual = new Date().getFullYear();

  this.MaterialService.dashboardTipoIngreso(anioActual).subscribe({
    next: response => {
      this.dashboardTipoIngreso = response.data;

      // Construir los datos para el gráfico
      const datosGrafico = this.dashboardTipoIngreso.map((item: any) => ({
        name: item.descripcion,
        value: item.conteo
      }));

      // Inicializar el gráfico
      const chart = echarts.init(this.graficoTipoIngreso.nativeElement);
      chart.setOption({
        title: { text: `Tipos de ingreso (${anioActual})`, left: 'center' },
        tooltip: { trigger: 'item' },
        legend: { bottom: '0%', left: 'center' },
        series: [
          {
            name: 'Categoría',
            type: 'pie',
            radius: '50%',
            data: datosGrafico,
            label: {
              formatter: (params: any) => {
                // Mostrar 0% si el valor es 0
                return params.value > 0
                  ? `${params.name}: ${params.value} (${params.percent}%)`
                  : `${params.name}: 0 (0%)`;
              }
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      });
    },
    error: err => {
      console.error('Error al obtener los datos del dashboard:', err);
    },
  });
}


cargarGraficoMateriales(): void {
  const anioActual = new Date().getFullYear();

  this.MaterialService.dashboardMateriales().subscribe({
    next: response => {
      const datosGrafico = response.data.map((item: any) => ({
        name: item.descripcion,
        value: item.conteo
      }));

      const chart = echarts.init(this.graficoMateriales.nativeElement); // o tu ref de div
      chart.setOption({
        title: { text: `Materiales por partida (${anioActual})`, left: 'center' },
        tooltip: { trigger: 'item' },
        legend: { bottom: '0%', left: 'center' },
        color: ['#4e79a7', '#59a14f', '#709c5f', '#2bf2ac', '#9e49ed', '#f28e2b', '#edc949', '#a3c4f3'], // colores armoniosos
        series: [
          {
            name: 'Materiales',
            type: 'pie',
            radius: '50%',
            data: datosGrafico,
            label: {
              formatter: (params: any) => {
                return params.value > 0
                  ? `${params.name}: ${params.value} (${params.percent}%)`
                  : `${params.name}: 0 (0%)`;
              }
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      });
    },
    error: err => {
      console.error('Error al obtener los datos del dashboard:', err);
    },
  });
}


//   cargarGraficoLinea(): void {
//     const chart = echarts.init(this.graficoLineaRef.nativeElement);
//     chart.setOption({
//       title: { text: 'Entradas por mes' },
//       tooltip: { trigger: 'axis' },
//       xAxis: { type: 'category', data: ['Ene', 'Feb', 'Mar', 'Abr'] },
//       yAxis: { type: 'value' },
//       series: [
//         {
//           data: [120, 200, 150, 80],
//           type: 'line',
//           smooth: true
//         }
//       ]
//     });
//   }

// cargarGraficoRadar(): void {
//   const chart = echarts.init(this.graficoRadarRef.nativeElement);
//   chart.setOption({
//     title: { text: 'Movimientos mensuales por tipo de producto', left: 'center' },
//     tooltip: { trigger: 'axis' },
//     legend: { bottom: 0 },
//     toolbox: {
//       feature: {
//         saveAsImage: {}
//       }
//     },
//     xAxis: {
//       type: 'category',
//       boundaryGap: false,
//       data: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']
//     },
//     yAxis: {
//       type: 'value'
//     },
//     series: [
//       {
//         name: 'Electrónica',
//         type: 'line',
//         stack: 'Total',
//         areaStyle: {},
//         data: [120, 132, 101, 134, 90, 230]
//       },
//       {
//         name: 'Herramientas',
//         type: 'line',
//         stack: 'Total',
//         areaStyle: {},
//         data: [220, 182, 191, 234, 290, 330]
//       },
//       {
//         name: 'Materiales',
//         type: 'line',
//         stack: 'Total',
//         areaStyle: {},
//         data: [150, 232, 201, 154, 190, 330]
//       }
//     ]
//   });
// }

obtenerMateriales() {
  this.MaterialService.obtenerRegistros().subscribe(
    response => {
      if (response.statusCode === 201) {
        this.materiales = response.data.map((mat: any) => ({
          label: `${mat.codigoPartida?.codigo || ''} - ${mat.codigoClase?.codigo || ''} - ${mat.codigo || ''} - ${mat.unidadMedida?.nombre || ''} - ${mat.descripcion}`,
          value: mat.id_material
        }));
        console.log('Materiales:', this.materiales); // Depuración
      }
    }
  );
}

}
