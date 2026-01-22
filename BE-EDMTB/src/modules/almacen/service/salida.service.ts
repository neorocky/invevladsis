import { Body, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository, DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Salida } from '../entities/salida.entity';
import { UnidadAdministrativa } from '../entities/unidadAdministrativa.entity';
import { SalidaDto } from '../dto/salida.dto';
import { DetalleSalida } from '../entities/detalleSalida.entity';
import { AuthService } from 'src/modules/auth/service/auth.service';

import { In } from 'typeorm';
import * as PdfPrinter from 'pdfmake';

@Injectable()
export class SalidaService {
  constructor(
    @InjectRepository(Salida)
    private salidaRepository: Repository<Salida>,

    @InjectRepository(DetalleSalida)
    private detalleSalidaRepository: Repository<DetalleSalida>,

        @InjectRepository(UnidadAdministrativa)
    private unidadAdministrativa: Repository<UnidadAdministrativa>,

    private readonly dataSource: DataSource,
    private readonly authService: AuthService,
  ) { }

   public async registrarSalida(SalidaDto: SalidaDto) {
      const queryRunner = this.dataSource.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();
      const id_usuario = this.authService.getUserFromJwt();

      try {
        // 1. Guardar la salida (sin materiales)
        const { materiales, ...datosSalida } = SalidaDto;

        const salida = this.salidaRepository.create(datosSalida);
        const salidaGuardada = await queryRunner.manager.save(salida);

      for (const mat of materiales) {
        const detalle = this.detalleSalidaRepository.create({
          id_salida_material : salidaGuardada .id_salida_material,
          id_material: mat.id_material,
          cantidad_solicitada: mat.cantidad_solicitada,
          total_almacen: mat.total_almacen,
          total_saldo: mat.total_saldo,
          id_usuario: id_usuario
        });

        await queryRunner.manager.save(detalle);
      }

        await queryRunner.commitTransaction();
        return {
          statusCode: 201,
          message: 'Solicitud realizada correctamente',
          data: [],
        };

      } catch (error) {
        await queryRunner.rollbackTransaction();
        throw new HttpException('Error al registrar la salida', HttpStatus.INTERNAL_SERVER_ERROR);
      } finally {
        await queryRunner.release();
      }
   }



     async salidas() {
    const foundProveedor = await this.salidaRepository.find({
      where: { estado: 1 },
      relations: [
        'unidadAdministrativa'
      ],
      order: {
        id_salida_material: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Ingresos no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Salidas obtenidas correctamente',
      data: foundProveedor
    };
  }

  async generarPDF(id: number): Promise<Buffer> {
    const foundProveedor = await this.salidaRepository.find({
      where: { id_salida_material: id },
      relations: [
        'unidadAdministrativa'
      ],
    });

  const ingreso = foundProveedor[0];

  const detalles = await this.detalleSalidaRepository.find({
      where: { id_salida_material: id },
      relations: ['material', 'material.unidadMedida', 'material.codigoPartida', 'material.codigoClase']
  });

let totalGeneral = 0;

const filasTabla = detalles.map((detalle) => {
  return [
    detalle.material.codigoPartida.codigo,
    detalle.material.codigoClase.codigo,
    detalle.material.codigo,
    detalle.material.descripcion,
    detalle.material.unidadMedida.nombre,
    detalle.cantidad_solicitada,
  ];
});

    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };

    const printer = new PdfPrinter(fonts);

    const docDefinition = {
      pageSize: 'LETTER', // ← Tamaño carta (216mm x 279mm)
      pageMargins: [40, 40, 40, 30], // (opcional) márgenes: left, top, right, bottom
      content: [
        {
          columns: [
            {
              width: '*',
              text: 'SALIDA DE ALMACÉN:\nALMACÉN: TERMINAL DE BUSES LA PAZ\n'+ingreso.gestion,
              style: 'header',
              margin: [0, 30, 0, 0],
              alignment: 'center'
            },
            {
              image: 'src/images/logo.jpg',
              width: 120,
              alignment: 'right',
              margin: [0, 0, 0, 0], // ajusta este para alinear vertical
              background: '#eef'
            }
          ]
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['12%', '60%', '16%', '10%'],
            body: [
              [
                { text: 'N° SALIDA:', bold: true }, ingreso.id_salida_material,
                { text: 'FECHA SALIDA:', bold: true }, new Date(ingreso.fecha_salida).toLocaleDateString('es-BO')
              ],
            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['20%', '30%', '20%', '30%'],
            body: [
              [
                { text: 'DIRECCIÓN ADMINISTRATIVA:', bold: true }, 'ADMINISTRACIÓN DE LA ENTIDAD DESCENTRALIZADA MUNICIPAL TERMINAL DE BUSES LA PAZ',
                { text: 'AUTORIZADO POR:', bold: true }, 'JHENNY IVELIZ ASTURIZAGA ASCARRUNZ'
              ],
            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['25%', '25%', '25%', '25%'],
            body: [
              [
                { text: 'SOLICITANTE:', bold: true }, ingreso.unidadAdministrativa.descripcion,
                { text: 'DESTINO:', bold: true }, ingreso.destino,
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
          {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['25%', '25%', '25%', '25%'],
            body: [
              [
                { text: 'N° REQUERIMIENTO GESTIÓN:', bold: true }, ingreso.n_requerimiento_gestion,
                { text: 'N° REQUERIMIENTO UNIDAD:', bold: true }, ingreso.n_requerimiento_unidad,
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },

        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['50%', '50%'],
            body: [
              [
                {
                  text: 'UNIDAD DE OPERACIONES Y MANTENIMIENTO 270 0 002',
                  bold: true,
                  fillColor: '#ccc', // un gris más oscuro
                  valign: 'middle',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: 'SERVICIO DE GESTIÓN DE OPERACIONES Y MANTENIMIENTO',
                  fillColor: '#ccc',
                  valign: 'middle',
                  margin: [0, 1, 0, 1]
                }
              ]
            ]
          },
          layout: 'noBorders',
          fontSize: 7
        },
        // {
        //   margin: [0, 15, 0, 5],
        //   text: 'UNIDAD DE OPERACIONES Y MANTENIMIENTO - SERVICIO DE GESTIÓN DE OPERACIONES Y MANTENIMIENTO',
        //   style: 'subheader',
        // },
        {
          margin: [0, 8, 0, 0], // ✔️ margen superior de 50px
          table: {
            widths: ['15%', '15%', '10%', '30%', '15%', '15%'],
            body: [
              [
                { text: 'PARTIDA', bold: true },
                { text: 'CLASE', bold: true },
                { text: 'TIPO', bold: true },
                { text: 'DESCRIPCIÓN', bold: true },
                { text: 'UNIDAD', bold: true },
                { text: 'CANTIDAD SOLICITADA', bold: true },

              ],
            ...filasTabla
            ]
          },
          fontSize: 8,
          alignment: 'center',
          layout: {
            paddingTop: () => 4,
            paddingBottom: () => 4,
            paddingLeft: () => 2,
            paddingRight: () => 2
          }
        },
        {
          absolutePosition: { x: 40, y: 730 }, // Ajusta según tu diseño
          table: {
            widths: ['30%', '30%', '40%'],
            body: [
              [
                {
                  text: 'ENCARGADO DE ALMACÉN\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: 'VERIF. UNIDAD SOLICITANTE\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: 'VoBo DIRECTOR O JEFE UNIDAD SOLICITANTE\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
              ]
            ]
          },
          layout: 'noBorders',
          fontSize: 8
        }
      ],
      styles: {
        header: { fontSize: 10, bold: true, alignment: 'left' },
        subheader: { fontSize: 10, bold: true, alignment: 'center' },
      },
      defaultStyle: {
        font: 'Helvetica',
        fontSize: 9
      }
    };


    const pdfDoc = printer.createPdfKitDocument(docDefinition);

    const chunks: Uint8Array[] = [];
    pdfDoc.on('data', (chunk: Uint8Array) => chunks.push(chunk));

    return new Promise<Buffer>((resolve, reject) => {
      pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
      pdfDoc.on('error', reject);
      pdfDoc.end();
    });
  }

    public async totalSolicitudesSalidaUnidad(
    @Body('gestion') gestion: string,
    @Body('id_unidad_administrativa') id_unidad_administrativa: number
  ) {
    const total = await this.salidaRepository.count({
      where: {
        gestion,
        id_unidad_administrativa
      }
    });

    return {
      statusCode: 201,
      message: 'Cantidad total encontra',
      data: total
    };
  }

    public async totalSolicitudesSalidaGestion(
    @Body('gestion') gestion: string
  ) {
    const total = await this.salidaRepository.count({
      where: {
        gestion
      }
    });

    return {
      statusCode: 201,
      message: 'Cantidad total encontra',
      data: total
    };
  }



    async detalleSalida(id_salida_material: number) {
    const foundDetalles = await this.detalleSalidaRepository.find({
      where: {
        estado: 1,
        id_salida_material,
      },
      relations: ['material', 'material.unidadMedida', 'material.codigoPartida', 'material.codigoClase']
    });

    if (!foundDetalles || foundDetalles.length === 0) {
      return {
        statusCode: 404,
        message: 'Sin detalles'
      };
    }



  return {
    statusCode: 201,
    message: 'Detalle de salidas obtenido correctamente',
    data: foundDetalles,
  };
  
  }

  async generarPDFPreliminar(formValues: any, items: any[]): Promise<Buffer> {
  const ingreso = formValues; // todos los datos del formulario
  
    const idUnidad = formValues.id_unidad_administrativa;

    // 2️⃣ Hacemos la consulta para traer información de la unidad
    const unidad = await this.unidadAdministrativa.findOne({
      where: { id_unidad_administrativa: idUnidad }
    });

  // Convertimos items en filas de tabla para el PDF
  const filasTabla = items.map((detalle) => [
    detalle.codigo_partida,
    detalle.codigo_clase,
    detalle.tipo,
    detalle.descripcion,
    detalle.unidad_medida,
    detalle.cantidad,
  ]);

  const fonts = {
    Helvetica: {
      normal: 'Helvetica',
      bold: 'Helvetica-Bold',
      italics: 'Helvetica-Oblique',
      bolditalics: 'Helvetica-BoldOblique',
    },
  };

  const printer = new PdfPrinter(fonts);

  const docDefinition = {
    pageSize: 'LETTER',
    pageMargins: [40, 40, 40, 30],
    content: [
      {
        columns: [
          {
            width: '*',
            text: `SALIDA DE ALMACÉN:\nALMACÉN: TERMINAL DE BUSES LA PAZ\n${ingreso.gestion}`,
            style: 'header',
            margin: [0, 30, 0, 0],
            alignment: 'center'
          },
          {
            image: 'src/images/logo.jpg',
            width: 120,
            alignment: 'right',
          }
        ]
      },
      // Datos generales
      {
        margin: [0, 10, 0, 0],
        table: {
          widths: ['12%', '60%', '16%', '10%'],
          body: [
            [
              { text: 'N° SALIDA:', bold: true }, formValues.n_requerimiento_gestion || '',
              { text: 'FECHA SALIDA:', bold: true }, formValues.fecha_salida
            ]
          ]
        },
        layout: 'noBorders',
        fontSize: 8
      },
      {
        margin: [0, 10, 0, 0],
        table: {
          widths: ['20%', '30%', '20%', '30%'],
          body: [
            [
              { text: 'DIRECCIÓN ADMINISTRATIVA:', bold: true }, 'ADMINISTRACIÓN DE LA ENTIDAD DESCENTRALIZADA MUNICIPAL TERMINAL DE BUSES LA PAZ',
              { text: 'AUTORIZADO POR:', bold: true }, 'JHENNY IVELIZ ASTURIZAGA ASCARRUNZ'
            ]
          ]
        },
        layout: 'noBorders',
        fontSize: 8
      },
      {
        margin: [0, 10, 0, 0],
        table: {
          widths: ['12%', '35%', '14%', '5%', '9%', '25%'],
          body: [
            [
              { text: 'SOLICITANTE:', bold: true }, unidad?.descripcion || '',
              { text: 'N° REQ UNIDAD:', bold: true }, formValues.n_requerimiento_unidad || '',
              { text: 'DESTINO:', bold: true }, formValues.destino || '',
            ]
          ]
        },
        layout: 'noBorders',
        fontSize: 8
      },
      {
        margin: [0, 8, 0, 0],
        table: {
          widths: ['15%', '15%', '10%', '30%', '15%', '15%'],
          body: [
            [
              { text: 'PARTIDA', bold: true },
              { text: 'CLASE', bold: true },
              { text: 'TIPO', bold: true },
              { text: 'DESCRIPCIÓN', bold: true },
              { text: 'UNIDAD', bold: true },
              { text: 'CANTIDAD SOLICITADA', bold: true },
            ],
            ...filasTabla
          ]
        },
        fontSize: 8,
        alignment: 'center',
        layout: {
          paddingTop: () => 4,
          paddingBottom: () => 4,
          paddingLeft: () => 2,
          paddingRight: () => 2
        }
      },
              {
          absolutePosition: { x: 40, y: 730 }, // Ajusta según tu diseño
          table: {
            widths: ['30%', '30%', '40%'],
            body: [
              [
                {
                  text: 'ENCARGADO DE ALMACÉN\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: 'VERIF. UNIDAD SOLICITANTE\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: 'VoBo DIRECTOR O JEFE UNIDAD SOLICITANTE\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
              ]
            ]
          },
          layout: 'noBorders',
          fontSize: 8
        }
      // Aquí puedes añadir más secciones como firmas, etc.
    ],
    styles: {
      header: { fontSize: 10, bold: true, alignment: 'left' },
      subheader: { fontSize: 10, bold: true, alignment: 'center' },
    },
    defaultStyle: { font: 'Helvetica', fontSize: 9 },
          background: function (currentPage, pageSize) {
        return {
          text: 'PRELIMINAR',
          color: 'gray',
          opacity: 0.5,
          bold: true,
          fontSize: 70,
          alignment: 'center',
          absolutePosition: {
            x: pageSize.width / 2 - 350, 
            y: pageSize.height / 2 - 40
          }
        };
      }
  };

  const pdfDoc = printer.createPdfKitDocument(docDefinition);
  const chunks: Uint8Array[] = [];
  pdfDoc.on('data', (chunk: Uint8Array) => chunks.push(chunk));

  return new Promise<Buffer>((resolve, reject) => {
    pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
    pdfDoc.on('error', reject);
    pdfDoc.end();
  });
}

}
