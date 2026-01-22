import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { AuthService } from 'src/modules/auth/service/auth.service';

import { CabeceraNomina } from '../entity/cabecera-nomina.entity';
import { CabeceraNominaDto } from '../dto/cabecera-nomina.dto';

import * as PdfPrinter from 'pdfmake';

@Injectable()
export class CabeceraNominaService {
    constructor(
        @InjectRepository(CabeceraNomina) private cabeceraNominaRepository: Repository<CabeceraNomina>,
        private readonly authService: AuthService,
    ) { }

    public async registrar(cabeceraNominaDto: CabeceraNominaDto) {
        try {
            const { mes, anio, id_tipo_personal } = cabeceraNominaDto;

            // Verificar si ya existe una planilla tipo 1 para el mes y año actual
            const existe = await this.cabeceraNominaRepository.findOne({
                where: {
                    mes,
                    anio,
                    id_tipo_personal: id_tipo_personal
                },
            });

            if (existe) {
                return {
                    statusCode: 301,
                    message: 'Ya se generó una planilla para ese mes y año.',
                };
            }

            //   const id_usuario_creacion = this.authService.getUserFromJwt();
            const id_usuario_creacion = 1;
            const DataComplete = { ...cabeceraNominaDto, id_usuario_creacion };
            const data = this.cabeceraNominaRepository.create(DataComplete);
            await this.cabeceraNominaRepository.save(data);
            return {
                statusCode: 201,
                message: 'Planilla registrada correctamente',
                data: [],
            };
        } catch {
            throw new HttpException(
                'Error al registrar la empresa',
                HttpStatus.BAD_REQUEST,
            );
        }
    }


    async obtener(id_tipo_personal: number) {
        const foundCabecera = await this.cabeceraNominaRepository.find({
            where: { estado: 1, id_tipo_personal: id_tipo_personal },
            relations: ['tipo_personal'],
        });

        return {
            statusCode: 201,
            message: 'Proveedores obtenidos correctamente',
            data: foundCabecera,
        };
    }


    async generarPDF(id: number): Promise<Buffer> {

        const foundCabecera = await this.cabeceraNominaRepository.find({
            where: { id_cabecera_planilla: id },
            relations: ['tipo_personal'],
        });

        const filasTabla = [
            [
                '1',                   // N°
                'Pérez',              // APELLIDO PATERNO
                'Lopez',              // APELLIDO MATERNO
                'Juan Carlos',        // NOMBRES
                'Técnico',            // PUESTO
                '12345678 LP',        // C.I
                '3000.00',            // SUELDO BÁSICO
                '30',                 // DIAS TRAB.
                '3000.00',            // BÁSICO
                '200.00',             // BONO ANT.
                '150.00',             // EXTRAS / NOCTURNO
                '100.00',             // DOMINICAL
                '0.00',               // OTROS BONOS
                '3450.00',            // TOTAL GANADO
                '345.00',             // APORTE LABORAL 10%
                '59.00',              // RIESGO COMÚN 1,71%
                '17.25',              // FONDO SOLIDARIO 0,5%
                '17.25',              // COMISIÓN AFP 0,5%
                '34.50',              // NACIONAL SOLIDARIO 1%
                '0.00',               // OTROS
                '473.00',             // TOTAL DESCUENTOS
                '2977.00',            // LIQUIDO PAGABLE
                '1000123456789'       // NÚMERO DE CUENTA
            ],
            [
                '2',
                'Gutiérrez',
                'Quispe',
                'María Elena',
                'Administrativa',
                '9876543 CB',
                '2800.00',
                '30',
                '2800.00',
                '150.00',
                '100.00',
                '80.00',
                '50.00',
                '3180.00',
                '318.00',
                '54.38',
                '15.90',
                '15.90',
                '31.80',
                '0.00',
                '435.98',
                '2744.02',
                '1000987654321'
            ]
        ];


        const totalGeneral = '480.00';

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
            pageOrientation: 'landscape',
            pageMargins: [50, 40, 40, 30], // (opcional) márgenes: left, top, right, bottom
            content: [
                {
                    columns: [
                        {
                            width: '*',
                            text: 'ENTIDAD DESCENTRALIZADA MUNICIPAL "TERMINAL DE BUSES LA PAZ"',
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
                        widths: ['25%', '25%', '30%', '20%'], // Ajusta estos valores si algún texto es muy largo
                        body: [
                            [
                                {
                                    columns: [
                                        { width: 'auto', text: 'Gestión:', bold: true, margin: [0, 0, 4, 0] },
                                        { width: '*', text: foundCabecera[0].anio }
                                    ],
                                    columnGap: 2,
                                    border: [false, false, false, false]
                                },
                                {
                                    columns: [
                                        { width: 'auto', text: 'Mes:', bold: true, margin: [0, 0, 4, 0] },
                                        { width: '*', text: foundCabecera[0].mes }
                                    ],
                                    columnGap: 2,
                                    border: [false, false, false, false]
                                },
                                {
                                    columns: [
                                        { width: 'auto', text: 'Partida:', bold: true, margin: [0, 0, 4, 0] },
                                        { width: '*', text: foundCabecera[0].tipo_personal.partida + ' - ' + foundCabecera[0].tipo_personal.descripcion }
                                    ],
                                    columnGap: 2,
                                    border: [false, false, false, false]
                                },
                                {
                                    columns: [
                                        { width: 'auto', text: 'N° Patronal CNS:', bold: true, margin: [0, 0, 4, 0] },
                                        { width: '*', text: '01-9014-0000-0' }
                                    ],
                                    columnGap: 2,
                                    border: [false, false, false, false]
                                }
                            ]
                        ]
                    },
                    layout: 'noBorders',
                    fontSize: 6
                }
                ,
                {
                    margin: [0, 8, 0, 0], // ✔️ margen superior de 50px
                    table: {
                        widths: ['4%', '4,5%', '4,5%', '4,5%', '5,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '4,5%', '8%'],
                        body: [
                            [
                                { text: 'N°', bold: true, fontSize: 5 },
                                { text: 'APELLIDO PATERNO', bold: true, fontSize: 5 },
                                { text: 'APELLIDO MATERNO', bold: true, fontSize: 5 },
                                { text: 'NOMBRES', bold: true, fontSize: 5 },
                                { text: 'PUESTO', bold: true, fontSize: 5 },
                                { text: 'C.I', bold: true, fontSize: 5 },
                                { text: 'SUELDO BÁSICO', bold: true, fontSize: 5 },
                                { text: 'DIAS TRAB.', bold: true, fontSize: 5 },
                                { text: 'BÁSICO', bold: true, fontSize: 5 },
                                { text: 'BONO ANT.', bold: true, fontSize: 5 },
                                { text: 'EXTRAS / NOCTURNO', bold: true, fontSize: 5 },
                                { text: 'DOMINICAL', bold: true, fontSize: 5 },
                                { text: 'OTROS BONOS', bold: true, fontSize: 5 },
                                { text: 'TOTAL GANADO', bold: true, fontSize: 5 },
                                { text: 'APORTE LABORAL 10%', bold: true, fontSize: 5 },
                                { text: 'RIESGO COMÚN 1,71%', bold: true, fontSize: 5 },
                                { text: 'FONDO SOLIDARIO 0,5%', bold: true, fontSize: 5 },
                                { text: 'COMISIÓN AFP 0,5%', bold: true, fontSize: 5 },
                                { text: 'NACIONAL SOLIDARIO 1%', bold: true, fontSize: 5 },
                                { text: 'OTROS', bold: true, fontSize: 5 },
                                { text: 'TOTAL DESCUENTOS', bold: true, fontSize: 5 },
                                { text: 'LIQUIDO PAGABLE', bold: true, fontSize: 5 },
                                { text: 'NÚMERO DE CUENTA', bold: true, fontSize: 5 }
                            ],
                            ...filasTabla
                        ]
                    },
                    fontSize: 6,
                    alignment: 'center',
                    layout: {
                        paddingTop: () => 4,
                        paddingBottom: () => 4,
                        paddingLeft: () => 2,
                        paddingRight: () => 2
                    }
                },
                {
                    text: '', // Espacio antes del salto
                    margin: [0, 20, 0, 0]
                },
                {// 👈 Esto hace que las firmas estén en una nueva página
                    table: {
                        widths: ['30%', '30%', '40%'],
                        body: [
                            [
                                {
                                    text: '___________________________\n\nFABRICIO AZURDUY\nENCARGADO DE GESTIÓN DE TALENTO HUMANO',
                                    alignment: 'center',
                                    margin: [0, 20, 0, 20] // Espacio vertical para firma
                                },
                                {
                                    text: '___________________________\n\nKATHERINE CHAVEZ GARFIAS\nJEFE DE UNIDAD DE ADMINISTRACIÓN, FINANZAS Y TECNOLOGÍA',
                                    alignment: 'center',
                                    margin: [0, 20, 0, 20]
                                },
                                {
                                    text: '___________________________\n\nDIRECTORA GENERAL EJECUTIVA',
                                    alignment: 'center',
                                    margin: [0, 20, 0, 20]
                                }
                            ]
                        ]
                    },
                    layout: 'noBorders',
                    fontSize: 7
                }
            ],
            styles: {
                header: { fontSize: 10, bold: true, alignment: 'left' },
                subheader: { fontSize: 10, bold: true, alignment: 'center' },
            },
            defaultStyle: {
                font: 'Helvetica',
                fontSize: 6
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
