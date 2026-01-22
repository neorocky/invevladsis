import { Body, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository, DataSource } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Ingreso } from '../entities/ingreso.entity';
import { IngresoDto } from '../dto/ingresodto';
import { DetalleIngresoDto } from '../dto/detalleIngreso.dto';
import { DetalleIngreso } from '../entities/detalleIngreso.entity';
import { In } from 'typeorm';
import { OpcionIngreso } from '../entities/opcion.entity';
import { SubOpcionIngreso } from '../entities/subopcion.entity';
import { UnidadAdministrativa } from '../entities/unidadAdministrativa.entity';
// import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from 'src/modules/auth/service/auth.service';

import * as PdfPrinter from 'pdfmake';
import * as fs from 'fs';

@Injectable()
export class IngresoService {
  constructor(
    @InjectRepository(Ingreso)
    private ingresoRepository: Repository<Ingreso>,

    @InjectRepository(OpcionIngreso)
    private opcionIngresoRepository: Repository<OpcionIngreso>,

    @InjectRepository(SubOpcionIngreso)
    private subOpcionIngresoRepository: Repository<SubOpcionIngreso>,

    @InjectRepository(UnidadAdministrativa)
    private unidadAdministrativaRepository: Repository<UnidadAdministrativa>,

    @InjectRepository(DetalleIngreso)
    private detalleIngresoRepository: Repository<DetalleIngreso>,

    private readonly dataSource: DataSource,
    private readonly authService: AuthService,
  ) { }

  public async registrarIngreso(IngresoDto: IngresoDto) {
    try {

      const id_usuario = this.authService.getUserFromJwt();
      const data = { ...IngresoDto, id_usuario };

      const ingreso = this.ingresoRepository.create(data);


      const ingresoGuardado = await this.ingresoRepository.save(ingreso);

      return {
        statusCode: 201,
        message: 'Ingreso registrado correctamente',
        data: {
          id_ingreso_material: ingresoGuardado.id_ingreso_material
        },
      };
    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async ingresos() {
    const foundProveedor = await this.ingresoRepository.find({
      where: { estado: In([1, 2]) },
      relations: [
        'opcionIngreso',
        'subOpcionIngreso',
        'proveedor'
      ],
      order: {
        id_ingreso_material: 'DESC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Ingresos no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Ingresos obtenidos correctamente',
      data: foundProveedor
    };
  }

  public async actualizarIngreso(
    id_ingreso_material: number,
    IngresoDto: IngresoDto,
  ) {
    const updatedEmpresa = await this.ingresoRepository.update(
      id_ingreso_material,
      IngresoDto,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Ingreso actualizado correctamente',
    };
  }

  async opcion_ingreso() {
    const foundProveedor = await this.opcionIngresoRepository.find({
      where: {
        estado: 1,
      },
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Ingresos no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Opción ingreso obtenido correctamente',
      data: foundProveedor
    };
  }

  async Subopcion_ingreso(id_opcion_ingreso: number) {
    const foundProveedor = await this.subOpcionIngresoRepository.find({
      where: {
        estado: 1,
        id_opcion_ingreso
      },
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Ingresos no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Sub Opción ingreso obtenido correctamente',
      data: foundProveedor
    };
  }

  async Subopcion_ingresoAll() {
    const foundProveedor = await this.subOpcionIngresoRepository.find({
      where: {
        estado: 1
      },
    });

    return { foundProveedor };
  }

  async UnidadAdministrativa() {
    const foundProveedor = await this.unidadAdministrativaRepository.find({
      where: {
        estado: 1,
      },
      order: {
        id_unidad_administrativa: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Ingresos no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Unidades administrativas obtenidas correctamente',
      data: foundProveedor
    };
  }

  public async totalSolicitudesIngresoGestion(
    gestion: string
  ) {
    const total = await this.ingresoRepository.count({
      where: { gestion },
    });

    return {
      statusCode: 201,
      message: 'Cantidad total encontra',
      data: total
    };
  }

  public async totalSolicitudesIngreso(
    @Body('gestion') gestion: string,
    @Body('id_unidad_administrativa') id_unidad_administrativa: number
  ) {
    const total = await this.ingresoRepository.count({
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

  public async finalizarSolicitud(dto: DetalleIngresoDto) {
      const id_usuario = this.authService.getUserFromJwt();
    

    const { id_ingreso_material, total, materiales } = dto;

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Crear y guardar cada detalle
      for (const mat of materiales) {
        const detalle = this.detalleIngresoRepository.create({
          id_ingreso_material,
          id_material: mat.id_material,
          cantidad: mat.cantidad,
          precio_unitario: mat.precio_unitario,
          subtotal: mat.subtotal,
          id_usuario,
        });

        await queryRunner.manager.save(detalle);
      }

      // Actualizar ingreso
      await this.ingresoRepository.update(id_ingreso_material, {
        total: total,
        id_usuario,
        estado: 2,
      });

      await queryRunner.commitTransaction();

      return {
        statusCode: 201,
        message: 'Ingreso finalizado correctamente',
        data: [],
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException('Error al finalizar el ingreso', HttpStatus.BAD_REQUEST);
    }
  }

  async detalleIngreso(id_ingreso_material: number) {
    const foundDetalles = await this.detalleIngresoRepository.find({
      where: {
        estado: 1,
        id_ingreso_material,
      },
      relations: ['material', 'material.unidadMedida', 'material.codigoPartida', 'material.codigoClase']
    });

    if (!foundDetalles || foundDetalles.length === 0) {
      return {
        statusCode: 404,
        message: 'Sin detalles'
      };
    }

  const detalles = foundDetalles.map(det => ({
    ...det,
    subtotal: parseFloat(det.subtotal as any),
  }));

  return {
    statusCode: 201,
    message: 'Detalle de ingresos obtenido correctamente',
    data: detalles, // Enviamos los detalles transformados
  };
  
  }






  async generarPDFPreliminar(id: number, items: any[]): Promise<Buffer> {
    const foundProveedor = await this.ingresoRepository.find({
      where: { id_ingreso_material: id },
      relations: [
        'opcionIngreso',
        'subOpcionIngreso',
        'proveedor',
        'unidadAdministrativa'
      ],
    });

  const ingreso = foundProveedor[0];
    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };

  const totalGeneral = items.reduce((sum, item) => {
    return sum + (item.subtotal || 0); // Si algún subtotal viene undefined, suma 0
  }, 0);

    const printer = new PdfPrinter(fonts);

    const docDefinition = {
      pageSize: 'LETTER', // ← Tamaño carta (216mm x 279mm)
      pageMargins: [40, 40, 40, 30], // (opcional) márgenes: left, top, right, bottom
      content: [
        {
          columns: [
            {
              width: '*',
              text: 'ENTRADA DE ALMACÉN:\nALMACÉN: TERMINAL DE BUSES LA PAZ\n'+ingreso.gestion,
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
    widths: ['12%', '60%', '18%', '10%'],
    body: [
      [
        { text: 'N° ENTRADA:', bold: true },
        ingreso.id_ingreso_material,
        { text: 'FECHA INGRESO:', bold: true},
        new Date(ingreso.fecha_ingreso).toLocaleDateString('es-BO')
      ],
    ]
  },
  layout: 'noBorders',
  fontSize: 8,
}

,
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
            widths: ['16%', '10%', '20%', '19%', '16%', '19%'],
            body: [
              [
                { text: 'MODALIDAD DE CONTRATACIÓN:', bold: true }, ingreso.subOpcionIngreso.descripcion,
      { text: 'CÓDIGO DE PROCESO DE CONTRATACIÓN:', bold: true }, ingreso.opcionIngreso.id_opcion_ingreso == 1 ? ingreso.codigo_proceso : '---',
      { text: 'N° CONTRATO ORD. DE COMPRA:', bold: true }, ingreso.opcionIngreso.id_opcion_ingreso == 1 ? ingreso.orden_compra : '---',
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['12%', '25%', '18%', '5%', '14%', '26%'],
            body: [
              [
                { text: 'SOLICITANTE:', bold: true }, ingreso.unidadAdministrativa.descripcion,
                { text: 'N° REQUERIMIENTO:', bold: true }, ingreso.numero_requerimiento,
                { text: 'CONCEPTO DE ENTRADA:', bold: true }, ingreso.concepto,
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['14%', '15%', '12%', '12%', '7%', '12%', '16%', '12%'],
            body: [
              [
                { text: 'RAZÓN SOCIAL:', bold: true }, ingreso.proveedor.razon_social,
                { text: 'N° FACTURA:', bold: true },ingreso.factura,
                { text: 'N° NIT:', bold: true },ingreso.proveedor.nit,
                { text: 'FECHA FACTURA:', bold: true }, new Date(ingreso.fecha_factura).toLocaleDateString('es-BO'),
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
                  text: ingreso.unidadAdministrativa.categoria_programatica,
                  bold: true,
                  fillColor: '#ccc', // un gris más oscuro
                  valign: 'middle',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: ingreso.unidadAdministrativa.unidad_ejecutora,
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
            widths: ['10%', '10%', '6%', '35%', '10%', '10%', '10%', '10%'],
            body: [
              [
                { text: 'PARTIDA', bold: true },
                { text: 'CLASE', bold: true },
                { text: 'TIPO', bold: true },
                { text: 'DESCRIPCIÓN', bold: true },
                { text: 'UNIDAD', bold: true },
                { text: 'CANTIDAD', bold: true },
                { text: 'COSTO UNITARIO', bold: true },
                { text: 'TOTAL', bold: true }
              ],
              ...items.map(item => [
                item.codigo_partida || '',
                item.codigo_clase || '',
                item.tipo || '',
                item.descripcion || '',
                item.unidad_medida || '',           // asegúrate que estos campos existan en el objeto
                item.cantidad || '',
                item.precio_unitario || '',
                item.subtotal || ''
              ])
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
          alignment: 'right',
          margin: [0, 10, 0, 0],
          text: 'TOTAL GENERAL: '+totalGeneral+' Bs.',
          bold: true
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
      },
      background: function (currentPage, pageSize) {
        return {
          text: 'PRELIMINAR',
          color: 'gray',
          opacity: 0.5,
          bold: true,
          fontSize: 70,
          alignment: 'center',
          absolutePosition: {
            x: pageSize.width / 2 - 350, // Ajusta este valor a mano si es necesario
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


  async generarPDF(id: number): Promise<Buffer> {
    const foundProveedor = await this.ingresoRepository.find({
      where: { id_ingreso_material: id },
      relations: [
        'opcionIngreso',
        'subOpcionIngreso',
        'proveedor',
        'unidadAdministrativa'
      ],
    });

  const ingreso = foundProveedor[0];

  const detalles = await this.detalleIngresoRepository.find({
      where: { id_ingreso_material: id },
      relations: ['material', 'material.unidadMedida', 'material.codigoPartida', 'material.codigoClase']
  });

let totalGeneral = 0;

const filasTabla = detalles.map((detalle) => {
  const subtotal = Number(detalle.subtotal);
  totalGeneral += subtotal;

  return [
    detalle.material.codigoPartida.codigo,
    detalle.material.codigoClase.codigo,
    detalle.material.codigo,
    detalle.material.descripcion,
    detalle.material.unidadMedida.nombre,
    detalle.cantidad,
    detalle.precio_unitario,
    detalle.subtotal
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
              text: 'ENTRADA DE ALMACÉN:\nALMACÉN: TERMINAL DE BUSES LA PAZ\n'+ingreso.gestion,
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
                { text: 'N° ENTRADA:', bold: true }, ingreso.id_ingreso_material,
                { text: 'FECHA INGRESO:', bold: true }, new Date(ingreso.fecha_ingreso).toLocaleDateString('es-BO')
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
            widths: ['16%', '10%', '20%', '19%', '16%', '19%'],
            body: [
              [
                { text: 'MODALIDAD DE CONTRATACIÓN:', bold: true }, ingreso.subOpcionIngreso.descripcion,
                { text: 'CÓDIGO DE PROCESO DE CONTRATACIÓN:', bold: true }, ingreso.codigo_proceso,
                { text: 'N° CONTRATO ORD. DE COMPRA:', bold: true }, ingreso.orden_compra,
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['12%', '25%', '18%', '5%', '14%', '26%'],
            body: [
              [
                { text: 'SOLICITANTE:', bold: true }, ingreso.unidadAdministrativa.descripcion,
                { text: 'N° REQUERIMIENTO:', bold: true }, ingreso.numero_requerimiento,
                { text: 'CONCEPTO DE ENTRADA:', bold: true }, ingreso.concepto,
              ],

            ]
          },
          layout: 'noBorders',
          fontSize: 8
        },
        {
          margin: [0, 10, 0, 0],
          table: {
            widths: ['14%', '15%', '12%', '12%', '7%', '12%', '16%', '12%'],
            body: [
              [
                { text: 'RAZÓN SOCIAL:', bold: true }, ingreso.proveedor.razon_social,
                { text: 'N° FACTURA:', bold: true },ingreso.factura,
                { text: 'N° NIT:', bold: true },ingreso.proveedor.nit,
                { text: 'FECHA FACTURA:', bold: true }, '20/06/2025'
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
                  text: ingreso.unidadAdministrativa.categoria_programatica,
                  bold: true,
                  fillColor: '#ccc', // un gris más oscuro
                  valign: 'middle',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: ingreso.unidadAdministrativa.unidad_ejecutora,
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
            widths: ['10%', '10%', '6%', '35%', '10%', '10%', '10%', '10%'],
            body: [
              [
                { text: 'PARTIDA', bold: true },
                { text: 'CLASE', bold: true },
                { text: 'TIPO', bold: true },
                { text: 'DESCRIPCIÓN', bold: true },
                { text: 'UNIDAD', bold: true },
                { text: 'CANTIDAD', bold: true },
                { text: 'COSTO UNITARIO', bold: true },
                { text: 'TOTAL', bold: true }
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
          alignment: 'right',
          margin: [0, 10, 0, 0],
          text: 'TOTAL GENERAL: '+totalGeneral+' Bs.',
          bold: true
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
}
