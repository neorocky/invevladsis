import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Material } from '../entities/material.entity';
// import { PrismaService } from '../prisma/prisma.service';
import { MaterialDto } from '../dto/material.dto';
import { EliminarMaterialDto } from '../dto/material.dto';
import * as AlmacenDto from '../dto/material.dto';

import { Ingreso } from '../entities/ingreso.entity';
import { Salida } from '../entities/salida.entity';
import { DetalleIngreso } from '../entities/detalleIngreso.entity';
import { DetalleSalida } from '../entities/detalleSalida.entity';

import { DataSource, Between, In } from 'typeorm';
import * as PdfPrinter from 'pdfmake';
import { layout } from 'pdfkit/js/page';

import { IngresoService } from './ingreso.service';
import { CodigoService } from './codigo.service';

import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class MaterialService {
  constructor(
    @InjectRepository(Material) private materialRepository: Repository<Material>,

    @InjectRepository(DetalleIngreso)
    private detalleIngresoRepository: Repository<DetalleIngreso>,

    @InjectRepository(DetalleSalida)
    private detalleSalidaRepository: Repository<DetalleSalida>,

    @InjectRepository(Salida)
    private SalidaRepository: Repository<Salida>,

    @InjectRepository(Ingreso)
    private IngresoRepository: Repository<Ingreso>,

    private readonly dataSource: DataSource,
    private readonly ingresoService: IngresoService,
    private readonly codigoService: CodigoService,
    private readonly authService: AuthService,
  ) { }

  public async registrarMaterial(MaterialDto: MaterialDto) {
    try {
      const id_usuario = this.authService.getUserFromJwt();
      const infoMaterial = { ...MaterialDto, id_usuario };
      const empresa = this.materialRepository.create(infoMaterial);

      await this.materialRepository.save(empresa);
      return {
        statusCode: 201,
        message: 'Material registrado correctamente',
        data: [],
      };

    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }


  public async actualizarMaterial(
    id_material: number,
    MaterialDto: MaterialDto,
  ) {
    const updatedMaterial = await this.materialRepository.update(
      id_material,
      MaterialDto,
    );
    if (updatedMaterial.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Material actualizado correctamente',
    };
  }

  public async eliminarMaterial(EliminarMaterialDto: EliminarMaterialDto) {
    const { id_material, id_usuario } = EliminarMaterialDto;
    const material = await this.materialRepository.findOne({
      where: { id_material },
    });

    if (!material) {
      throw new HttpException('Material no encontrado', HttpStatus.NOT_FOUND);
    }

    material.estado = 0;
    material.id_usuario = id_usuario;

    await this.materialRepository.save(material);
    return {
      statusCode: 201,
      message: 'Material eliminado exitosamente'
    };
  }


  async material() {
    const materiales = await this.materialRepository.find({
      where: { estado: 1 },
      relations: [
        'codigoPartida',
        'codigoClase',
        // 'proveedor',
        'unidadMedida',
      ],
      order: {
        id_material: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    for (const material of materiales) {
      const total = await this.dataSource
        .getRepository(DetalleIngreso)
        .createQueryBuilder('detalle')
        .select('SUM(detalle.cantidad)', 'total')
        .where('detalle.id_material = :id', { id: material.id_material })
        .andWhere('detalle.estado = :estado', { estado: 1 }) // opcional: solo registros activos
        .getRawOne();

      material.total_ingreso = Number(total.total) || 0;

      const totalSalida = await this.dataSource
        .getRepository(DetalleSalida)
        .createQueryBuilder('salida')
        .select('SUM(salida.cantidad_solicitada)', 'total')
        .where('salida.id_material = :id', { id: material.id_material })
        .andWhere('salida.estado = :estado', { estado: 1 })
        .getRawOne();

      material.total_salida = Number(totalSalida.total) || 0;

    }

    return {
      statusCode: 201,
      message: 'Materiales obtenidos correctamente',
      data: materiales,
    };

  }

  public async cantidadMaterial(
    id_codigo_clase: number
  ) {
    const total = await this.materialRepository.count({
      where: { id_codigo_clase },
    });

    return {
      statusCode: 201,
      message: 'Cantidad de materiales encontrados',
      data: total
    };
  }
  //   async materialStock() {
  //     // return await this.prisma.EjecutarQuery(`
  //     //   SELECT cp.id_codigo_partida, cp.codigo as codigo_partida,cc.id_codigo_clase, cc.codigo as codigo_clase, m.codigo, m.id_material, m.descripcion, p.id_proveedor, p.razon_social as proveedor, um.id_unidad_medida, um.nombre as nombre_medida, um.descripcion as descripcion_medida  FROM almacen.material m
  //     //   inner join almacen.codigo_partida cp
  //     //   on m.id_codigo_partida = cp.id_codigo_partida
  //     //   inner join almacen.codigo_clase cc
  //     //   on m.id_codigo_clase = cc.id_codigo_clase
  //     //   inner join almacen.proveedor p
  //     //   on m.id_proveedor = p.id_proveedor
  //     //   inner join almacen.unidad_medida um
  //     //   on m.id_unidad_medida = um.id_unidad_medida
  //     //   WHERE m.estado=1`
  //     //   ,`Materiales encontrados`);


  //     return await this.prisma.EjecutarQuery(`
  //       SELECT 
  //   cp.id_codigo_partida, 
  //   cp.codigo AS codigo_partida,
  //   cc.id_codigo_clase, 
  //   cc.codigo AS codigo_clase, 
  //   m.codigo, 
  //   m.id_material, 
  //   m.descripcion, 
  //   p.id_proveedor, 
  //   p.razon_social AS proveedor, 
  //   um.id_unidad_medida, 
  //   um.nombre AS nombre_medida, 
  //   um.descripcion AS descripcion_medida,
  //   COALESCE(SUM(imd.cantidad), 0) AS stock
  // FROM 
  //   almacen.material m
  // INNER JOIN almacen.codigo_partida cp ON m.id_codigo_partida = cp.id_codigo_partida
  // INNER JOIN almacen.codigo_clase cc ON m.id_codigo_clase = cc.id_codigo_clase
  // INNER JOIN almacen.proveedor p ON m.id_proveedor = p.id_proveedor
  // INNER JOIN almacen.unidad_medida um ON m.id_unidad_medida = um.id_unidad_medida
  // LEFT JOIN almacen.ingreso_material_detalle imd 
  //   ON m.id_material = imd.id_material AND imd.estado = 1
  // WHERE 
  //   m.estado = 1
  // GROUP BY 
  //   cp.id_codigo_partida, cp.codigo,
  //   cc.id_codigo_clase, cc.codigo,
  //   m.codigo, m.id_material, m.descripcion,
  //   p.id_proveedor, p.razon_social,
  //   um.id_unidad_medida, um.nombre, um.descripcion`
  //       ,`Materiales encontrados`);
  //   }




  //   async codigoClaseIdPartida(id_codigo_partida: number) {
  //     return await this.prisma.EjecutarQuery(
  //       `SELECT * FROM almacen.codigo_clase WHERE estado=1 AND id_codigo_partida=${id_codigo_partida}`,
  //       `Código de entidad encontrados`
  //     );
  //   }

  //   async cantidadMaterial(id_codigo_clase: number) {
  //     return await this.prisma.EjecutarQuery(
  //       `SELECT count(*) AS total_materiales FROM almacen.material WHERE id_codigo_clase = ${id_codigo_clase}`,
  //       "Material encontrado"
  //     );
  //   }

  // async opcionesIngreso() {
  //   return await this.prisma.EjecutarQuery(`SELECT * FROM almacen.opcion_ingreso WHERE estado=1`, `Proveedores encontrados`);
  // }

  // async subOpciones(id_opcion: number) {
  //   return await this.prisma.EjecutarQuery(
  //     `SELECT * FROM almacen.subopcion_ingreso WHERE estado=1 AND id_opcion_ingreso=${id_opcion}`,
  //     `Código de entidad encontrados`
  //   );
  // }




  async tomaInventario(filtros: { fechaInicio: string, fechaFin: string }): Promise<Buffer> {
    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };
    const printer = new PdfPrinter(fonts);
    const filasTabla: any[] = [];


    const { fechaInicio, fechaFin } = filtros;

    const ingreso = await this.IngresoRepository.find({
      where: {
        estado: 2,
        ...(fechaInicio && fechaFin ? { fecha_ingreso: Between(fechaInicio, fechaFin) } : {})
      }
    });

    const salida = await this.SalidaRepository.find({
      where: {
        estado: 1,
        ...(fechaInicio && fechaFin ? { fecha_salida: Between(fechaInicio, fechaFin) } : {})
      }
    });

    const materiales = await this.materialRepository.find({
      where: { estado: 1 },
      relations: ['unidadMedida', 'codigoPartida', 'codigoClase']
    });


    const ingresoIds = ingreso.map(i => i.id_ingreso_material).filter(Boolean);
    const salidaIds = salida.map(s => s.id_salida_material).filter(Boolean);

    const ingresos = await this.detalleIngresoRepository.find({
      where: {
        estado: 1,
        id_ingreso_material: In(ingresoIds)
        // ...(ingresoIds.length ? { id_ingreso_material: In(ingresoIds) } : {})
      },
      relations: ['material']
    });

    const salidas = await this.detalleSalidaRepository.find({
      where: {
        estado: 1,
        // ...(salidaIds.length ? { id_salida_material: In(salidaIds) } : {})
        id_salida_material: In(salidaIds)
      },
      relations: ['material']
    });



    const inventarioMap = new Map<string, {
      partida: string,
      clase: string,
      codigo: string,
      descripcion: string,
      unidad: string,
      ingresado: number,
      salido: number
    }>();

    // Inicializar todos los materiales
    materiales.forEach(material => {
      const key = String(material.id_material);
      inventarioMap.set(key, {
        partida: String(material.codigoPartida?.codigo || ''),
        clase: String(material.codigoClase?.codigo || ''),
        codigo: String(material.codigo || ''),
        descripcion: material.descripcion || '',
        unidad: material.unidadMedida?.nombre || '',
        ingresado: 0,
        salido: 0
      });
    });


    ingresos.forEach(detalle => {
      const id = detalle.material?.id_material ?? detalle.id_material;
      if (!id) return; // ignorar si no hay ID
      const key = String(id);
      const item = inventarioMap.get(key);
      if (item) {
        item.ingresado += Number(detalle.cantidad) || 0;
      }
    });

    // Sumar salidas
    salidas.forEach(detalle => {
      const id = detalle.material?.id_material ?? detalle.id_material;
      if (!id) return; // ignorar si no hay ID
      const key = String(id);
      const item = inventarioMap.get(key);
      if (item) {
        item.salido += Number(detalle.cantidad_solicitada) || 0;
      }
    });

    const inventarioArray = Array.from(inventarioMap.values());

    inventarioArray.sort((a, b) => {
      if (a.partida < b.partida) return -1;
      if (a.partida > b.partida) return 1;
      if (a.clase < b.clase) return -1;
      if (a.clase > b.clase) return 1;
      if (a.codigo < b.codigo) return -1;
      if (a.codigo > b.codigo) return 1;
      return 0;
    });

    // Agrupar por partida y construir filas
    let nro = 1;
    let partidaActual = '';
    let contadorPartida = 0;

    inventarioArray.forEach(item => {
      const saldoActual = item.ingresado - item.salido;

      if (partidaActual && item.partida !== partidaActual) {
        filasTabla.push([
          '', '', '', '',
          {
            text: `Total Items Partida ${partidaActual}:`,
            colSpan: 2,
            alignment: 'right',
            bold: true,
            margin: [0, 0, 0, 6]
          },
          '',
          { text: String(contadorPartida), bold: true },
          '', ''
        ]);
        contadorPartida = 0;
      }

      filasTabla.push([
        { text: nro++, bold: true },
        item.partida,
        item.clase,
        item.codigo,
        item.descripcion,
        item.unidad,
        saldoActual,
        '',
        ''
      ]);

      partidaActual = item.partida;
      contadorPartida++;
    });
    // Insertar total de la última partida
    if (partidaActual) {
      filasTabla.push([
        '', '', '', '',
        {
          text: `Total Items Partida ${partidaActual}:`,
          colSpan: 2,
          alignment: 'right',
          bold: true,
          margin: [0, 0, 0, 6] // ✅ margen superior e inferior
        },
        '',
        { text: String(contadorPartida), bold: true }, // ✅ número en negrita
        '', ''
      ]);
    }

    const totalGlobalItems = nro - 1; // nro ya se incrementa por cada ítem



    // Definición del documento PDF
    const docDefinition = {
      pageSize: 'LETTER',
      pageMargins: [40, 40, 40, 30],
      content: [
        {
          table: {
            widths: ['*'],
            body: [
              [
                {
                  columns: [
                    {
                      width: '*',
                      text: `Reporte Para Toma de Inventarios\nAlmacén: 1 Entidad Descentralizada Municipal Terminal De Buses De La Paz\nDel: ${filtros.fechaInicio} Al: ${filtros.fechaFin}`,
                      style: 'header',
                      margin: [0, 12, 0, 0],
                      alignment: 'center'
                    },
                    { image: 'src/images/gamlp.png', width: 80, alignment: 'right' },
                    { image: 'src/images/logo.jpg', width: 80, alignment: 'right' }
                  ]
                }
              ]
            ]
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
            hLineColor: () => '#000',
            vLineColor: () => '#000'
          },
          margin: [0, 0, 0, 10]
        },
        {
          margin: [0, 8, 0, 120],
          table: {
            widths: ['5%', '9%', '8%', '6%', '30%', '12%', '8%', '10%', '13%'],
            body: [
              [
                { text: 'Nro.', bold: true },
                { text: 'PARTIDA', bold: true },
                { text: 'CLASE', bold: true },
                { text: 'TIPO', bold: true },
                { text: 'DESCRIPCIÓN ITEM', bold: true },
                { text: 'UNIDAD', bold: true },
                { text: 'SALDO ACTUAL', bold: true },
                { text: 'REPORTE FÍSICO', bold: true },
                { text: 'OBSERVACIONES', bold: true },
              ],
              ...filasTabla
            ]
          },
          fontSize: 7,
          alignment: 'center',
          layout: 'noBorders'
        },
        {
          table: {
            widths: ['10%', '40%', '40%', '10%'],
            body: [
              [
                '',
                {
                  text: '...................................................\n\nENCARGADO DE ALMACÉN\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: '...................................................\n\nVo.Bo Jefe de Unidad\n(FIRMA Y SELLO)',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                ''
              ]
            ]
          },
          layout: 'noBorders',
          fontSize: 7
        },
        {
          margin: [0, 80, 0, 0],
          table: {
            widths: ['10%', '40%', '40%', '10%'],
            body: [
              [
                '',
                {
                  text: '...................................................\n\nFirma y sello\nVeedor',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                {
                  text: '...................................................\n\nFirma y sello\nVeedor',
                  valign: 'middle',
                  alignment: 'center',
                  margin: [0, 1, 0, 1] // alto para centrar verticalmente
                },
                ''
              ]
            ]
          },
          layout: 'noBorders',
          fontSize: 7
        }
      ],
      styles: {
        header: { fontSize: 10, bold: true, alignment: 'center' },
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


  async existenciaActuales(filtros: { fechaFin: string }): Promise<Buffer> {
    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };
    const PdfPrinter = require('pdfmake/src/printer'); // o como lo tengas importado
    const printer = new PdfPrinter(fonts);
    const filasTabla: any[] = [];

    const fechaFin = filtros.fechaFin ? filtros.fechaFin + 'T23:59:59.999' : undefined;
    const gestionActual = filtros.fechaFin ? String(filtros.fechaFin).split('-')[0] : new Date().getFullYear().toString();
    const fechaInicioAnio = `${gestionActual}-01-01T00:00:00.000`;

    // Traer todos los ingresos de la gestión
    const ingresos = await this.IngresoRepository.find({
      where: {
        estado: 2,
        fecha_ingreso: (fechaInicioAnio && fechaFin) ? Between(fechaInicioAnio, fechaFin) : undefined
      }
    });

    const ingresosIniciales = ingresos.filter(i => i.id_unidad_administrativa === 0);
    const ingresosGestion = ingresos.filter(i => i.id_unidad_administrativa !== 0);

    // Traer salidas de la gestión
    const salidas = await this.SalidaRepository.find({
      where: {
        estado: 1,
        fecha_salida: (fechaInicioAnio && fechaFin) ? Between(fechaInicioAnio, fechaFin) : undefined
      }
    });

    const materiales = await this.materialRepository.find({
      where: { estado: 1 },
      relations: ['unidadMedida', 'codigoPartida', 'codigoClase']
    });

    // IDs para buscar detalles
    const ingresoInicialIds = ingresosIniciales.map(i => i.id_ingreso_material);
    const ingresoGestionIds = ingresosGestion.map(i => i.id_ingreso_material);
    const salidaIds = salidas.map(s => s.id_salida_material);

    // Detalles de ingresos iniciales y de gestión (ordenados por id_ingreso_material)
    const detallesIngresos = await this.detalleIngresoRepository.find({
      where: {
        estado: 1,
        id_ingreso_material: In([...ingresoInicialIds, ...ingresoGestionIds])
      },
      relations: ['material'],
      order: { id_ingreso_material: 'ASC', id_ingreso_material_detalle: 'ASC' }
    });

    // Detalles de salidas
    const detallesSalidas = await this.detalleSalidaRepository.find({
      where: {
        estado: 1,
        id_salida_material: In(salidaIds)
      },
      relations: ['material'],
      order: { id_salida_material: 'ASC', id_salida_material_detalle: 'ASC' }
    });

    console.log('TOTAL DETALLES INGRESOS: ' + detallesIngresos.length);
    console.log('TOTAL DETALLES SALIDAS: ' + detallesSalidas.length);

    // Agrupar ingresos por material
    const ingresosPorMaterial = new Map<number, Array<{
      cantidad: number,
      costoUnitario: number,
      id_detalle_ingreso: number
    }>>();
    detallesIngresos.forEach(det => {
      const id = det.material?.id_material ?? det.id_material;
      if (!id) return;
      if (!ingresosPorMaterial.has(id)) ingresosPorMaterial.set(id, []);
      ingresosPorMaterial.get(id)!.push({
        cantidad: Number(det.cantidad),
        costoUnitario: Number(det.cantidad) > 0 ? Number(det.subtotal) / Number(det.cantidad) : 0,
        id_detalle_ingreso: det.id_ingreso_material_detalle
      });
    });

    // Agrupar salidas por material
    const salidasPorMaterial = new Map<number, Array<{
      cantidad: number
    }>>();
    detallesSalidas.forEach(det => {
      const id = det.material?.id_material ?? det.id_material;
      if (!id) return;
      if (!salidasPorMaterial.has(id)) salidasPorMaterial.set(id, []);
      salidasPorMaterial.get(id)!.push({
        cantidad: Number(det.cantidad_solicitada)
      });
    });

    // Calcular existencias y costos por PEPS
    const inventarioMap = new Map<string, {
      partida: string,
      clase: string,
      codigo: string,
      descripcion: string,
      unidad: string,
      existenciaInicial: number,
      costoExistenciaInicial: number,
      ingresoGestion: number,
      costoIngresoGestion: number,
      salidasGestion: number,
      costoSalida: number,
      saldo: number,
      costoSaldo: number
    }>();

    materiales.forEach(material => {
      const key = String(material.id_material);
      inventarioMap.set(key, {
        partida: String(material.codigoPartida?.codigo || ''),
        clase: String(material.codigoClase?.codigo || ''),
        codigo: String(material.codigo || ''),
        descripcion: material.descripcion || '',
        unidad: material.unidadMedida?.nombre || '',
        existenciaInicial: 0,
        costoExistenciaInicial: 0,
        ingresoGestion: 0,
        costoIngresoGestion: 0,
        salidasGestion: 0,
        costoSalida: 0,
        saldo: 0,
        costoSaldo: 0
      });
    });

    // Sumar existencia inicial y su costo
    detallesIngresos.forEach(detalle => {
      const id = detalle.material?.id_material ?? detalle.id_material;
      if (!id) return;
      const key = String(id);
      const item = inventarioMap.get(key);
      if (item) {
        if (ingresoInicialIds.includes(detalle.id_ingreso_material)) {
          item.existenciaInicial += Number(detalle.cantidad) || 0;
          item.costoExistenciaInicial += Number(detalle.subtotal) || 0;
        } else {
          item.ingresoGestion += Number(detalle.cantidad) || 0;
          item.costoIngresoGestion += Number(detalle.subtotal) || 0;
        }
      }
    });

    // Calcular costo de salida por PEPS
    inventarioMap.forEach((item, key) => {
      const id = Number(key);
      // Copia de los lotes de ingreso (FIFO)
      const lotes: Array<{ cantidad: number, costoUnitario: number }> = [];
      (ingresosPorMaterial.get(id) || []).forEach(lote => {
        lotes.push({ cantidad: lote.cantidad, costoUnitario: lote.costoUnitario });
      });

      let totalSalidas = 0;
      let totalCostoSalida = 0;

      (salidasPorMaterial.get(id) || []).forEach(salida => {
        let cantidadRestante = salida.cantidad;
        totalSalidas += cantidadRestante;
        // Consumir lotes FIFO
        for (let i = 0; i < lotes.length && cantidadRestante > 0; i++) {
          const lote = lotes[i];
          if (lote.cantidad === 0) continue;
          const consumir = Math.min(lote.cantidad, cantidadRestante);
          totalCostoSalida += consumir * lote.costoUnitario;
          lote.cantidad -= consumir;
          cantidadRestante -= consumir;
        }
      });

      item.salidasGestion = totalSalidas;
      item.costoSalida = totalCostoSalida;

      // Saldos finales
      const totalIngresos = item.existenciaInicial + item.ingresoGestion;
      item.saldo = totalIngresos - totalSalidas;

      // Costo saldo: suma de los lotes restantes
      let costoSaldo = 0;
      lotes.forEach(lote => {
        costoSaldo += lote.cantidad * lote.costoUnitario;
      });
      item.costoSaldo = costoSaldo;
    });

    // Ordenar y armar filas
    const inventarioArray = Array.from(inventarioMap.values());
    inventarioArray.sort((a, b) => {
      if (a.partida < b.partida) return -1;
      if (a.partida > b.partida) return 1;
      if (a.clase < b.clase) return -1;
      if (a.clase > b.clase) return 1;
      if (a.codigo < b.codigo) return -1;
      if (a.codigo > b.codigo) return 1;
      return 0;
    });

    let partidaActual = '';
    let contadorPartida = 0;
    let sumaCostoExistenciaInicial = 0;
    let sumaCostoIngresoGestion = 0;
    let sumaCostoSalida = 0;
    let sumaCostoSaldo = 0;

    // Helper: construir fila total con costos en las mismas columnas de costo
    function filaTotalPartida(partida: string, sumIni: number, sumIng: number, sumSal: number, sumSaldo: number) {
      return [
        '', '', '',
        { text: `Total Costos Partida ${partida}:`, alignment: 'right', bold: true, margin: [0, 0, 0, 6] },
        '',
        '',
        { text: (Number(sumIni) || 0).toFixed(2), bold: true },
        '',
        { text: (Number(sumIng) || 0).toFixed(2), bold: true },
        '',
        { text: (Number(sumSal) || 0).toFixed(2), bold: true },
        '',
        { text: (Number(sumSaldo) || 0).toFixed(2), bold: true }
      ];
    }


    inventarioArray.forEach(item => {
      if (partidaActual && item.partida !== partidaActual) {
        // Pushear fila de total de la partida anterior
        filasTabla.push(filaTotalPartida(partidaActual, sumaCostoExistenciaInicial, sumaCostoIngresoGestion, sumaCostoSalida, sumaCostoSaldo));
        contadorPartida = 0;
        sumaCostoExistenciaInicial = 0;
        sumaCostoIngresoGestion = 0;
        sumaCostoSalida = 0;
        sumaCostoSaldo = 0;
      }

      // Fila de detalle (13 columnas)
      filasTabla.push([
        item.partida, // PARTIDA
        item.clase,   // CLASE
        item.codigo,  // TIPO
        item.descripcion, // DESCRIPCIÓN ITEM
        item.unidad,      // UNIDAD
        item.existenciaInicial, // EX. INICIAL
        (Number(item.costoExistenciaInicial) || 0).toFixed(2), // COSTO EX. INI
        item.ingresoGestion, // ING. GESTIÓN
        (Number(item.costoIngresoGestion) || 0).toFixed(2), // COSTO ING.
        item.salidasGestion, // SAL. GESTIÓN
        (Number(item.costoSalida) || 0).toFixed(2), // COSTO SAL.
        item.saldo, // SALDO
        (Number(item.costoSaldo) || 0).toFixed(2) // COSTO SALDO
      ]);

      partidaActual = item.partida;
      contadorPartida++;
      sumaCostoExistenciaInicial += item.costoExistenciaInicial;
      sumaCostoIngresoGestion += item.costoIngresoGestion;
      sumaCostoSalida += item.costoSalida;
      sumaCostoSaldo += item.costoSaldo;
    });

    // Última partida: si quedó una
    if (partidaActual) {
      filasTabla.push(filaTotalPartida(partidaActual, sumaCostoExistenciaInicial, sumaCostoIngresoGestion, sumaCostoSalida, sumaCostoSaldo));
    }

    // Debug: verificar que todas las filas tienen 13 columnas
    filasTabla.forEach((fila, i) => {
      if (!Array.isArray(fila) || fila.length !== 13) {
        console.error(`Fila ${i} inválida - columnas = ${Array.isArray(fila) ? fila.length : 'no-array'}`, fila);
      }
    });

    const docDefinition = {
      pageSize: 'LETTER',
      pageMargins: [40, 40, 40, 30],
      content: [
        {
          table: {
            widths: ['*'],
            body: [
              [
                {
                  columns: [
                    {
                      width: '*',
                      text: `Reporte de Existencias Actuales\nAlmacén: 1 Entidad Descentralizada Municipal Terminal De Buses De La Paz\nAl: ${filtros.fechaFin}`,
                      style: 'header',
                      margin: [0, 12, 0, 0],
                      alignment: 'center'
                    },
                    { image: 'src/images/gamlp.png', width: 80, alignment: 'right' },
                    { image: 'src/images/logo.jpg', width: 80, alignment: 'right' }
                  ]
                }
              ]
            ]
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
            hLineColor: () => '#000',
            vLineColor: () => '#000'
          },
          margin: [0, 0, 0, 10]
        },
        {
          table: {
            widths: ['6%', '5%', '5%', '28%', '6%', '6%', '6%', '6%', '6%', '6%', '6%', '6%', '6%'],
            body: [
              [
                { text: 'PARTIDA', bold: true },
                { text: 'CLASE', bold: true },
                { text: 'TIPO', bold: true },
                { text: 'DESCRIPCIÓN ITEM', bold: true },
                { text: 'UNIDAD', bold: true },
                { text: 'EX. INICIAL', bold: true },
                { text: 'COSTO EX. INI', bold: true },
                { text: 'ING. GESTIÓN', bold: true },
                { text: 'COSTO ING.', bold: true },
                { text: 'SAL. GESTIÓN', bold: true },
                { text: 'COSTO SAL.', bold: true },
                { text: 'SALDO', bold: true },
                { text: 'COSTO SALDO', bold: true }
              ],
              ...filasTabla
            ]
          },
          fontSize: 6,
          alignment: 'center',
          layout: {
            hLineWidth: () => 0,
            vLineWidth: () => 0,
            paddingLeft: () => 4,
            paddingRight: () => 0,
            paddingTop: () => 4,
            paddingBottom: () => 0
          },
        },
      ],
      styles: {
        header: { fontSize: 10, bold: true, alignment: 'center' },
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



  async kardex(reporte: { id_material: number }): Promise<Buffer> {
    const { id_material } = reporte;

    const fonts = {
      Helvetica: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    };
    const PdfPrinter = require('pdfmake/src/printer');
    const printer = new PdfPrinter(fonts);
    const filasEntrada: any[] = [];
    const filasSalida: any[] = [];

    const formatFecha = (fecha: string): string => {
      const d = new Date(fecha);
      return isNaN(d.getTime())
        ? ''
        : `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1)
          .toString()
          .padStart(2, '0')}/${d.getFullYear()}`;
    };

    const formatCantidad = (valor: number): string => {
      return Number(valor) % 1 === 0 ? String(Number(valor)) : valor.toFixed(2);
    };

    const ingresos = await this.IngresoRepository.find({ where: { estado: 2 } });
    const salidas = await this.SalidaRepository.find({ where: { estado: 1 } });

    const ingresoMap = new Map<number, string>();
    ingresos.forEach(i => ingresoMap.set(i.id_ingreso_material, i.fecha_ingreso));

    const salidaMap = new Map<number, { fecha: string; destino: string }>();
    salidas.forEach(s =>
      salidaMap.set(s.id_salida_material, {
        fecha: s.fecha_salida,
        destino: s.destino || '',
      })
    );

    const ingresoIds = ingresos.map(i => i.id_ingreso_material);
    const salidaIds = salidas.map(s => s.id_salida_material);

    const detallesIngreso = await this.detalleIngresoRepository.find({
      where: {
        estado: 1,
        id_ingreso_material: In(ingresoIds),
        material: { id_material },
      },
      relations: ['material'],
    });

    const detallesSalida = await this.detalleSalidaRepository.find({
      where: {
        estado: 1,
        id_salida_material: In(salidaIds),
        material: { id_material },
      },
      relations: ['material'],
    });

    const material = await this.materialRepository.findOne({
      where: { id_material },
      relations: ['unidadMedida', 'codigoPartida', 'codigoClase'],
    });

    detallesIngreso.forEach(det => {
      const idIngreso = det.id_ingreso_material;
      const fecha = ingresoMap.get(idIngreso) || '';
      filasEntrada.push([
        { text: String(idIngreso), alignment: 'center' },
        { text: formatFecha(fecha), alignment: 'center' },
        { text: formatCantidad(det.cantidad), alignment: 'right' },
      ]);
    });

    detallesSalida.forEach(det => {
      const idSalida = det.id_salida_material;
      const salidaInfo = salidaMap.get(idSalida);
      const fecha = salidaInfo?.fecha || '';
      const destino = salidaInfo?.destino || '';
      filasSalida.push([
        { text: String(idSalida), alignment: 'center' },
        { text: formatFecha(fecha), alignment: 'center' },
        { text: formatCantidad(det.cantidad_solicitada), alignment: 'right' },
        { text: destino, alignment: 'left' },
      ]);
    });

    const totalEntrada = detallesIngreso.reduce((sum, d) => sum + Number(d.cantidad), 0);
    const totalSalida = detallesSalida.reduce((sum, d) => sum + Number(d.cantidad_solicitada), 0);
    const saldoFinal = totalEntrada - totalSalida;

    const docDefinition = {
      pageSize: 'LETTER',
      pageMargins: [40, 40, 40, 30],
      content: [
        {
          table: {
            widths: ['*'],
            body: [
              [
                {
                  columns: [
                    {
                      width: '*',
                      text: `Kardex\nAlmacén: 1 Entidad Descentralizada Municipal Terminal De Buses De La Paz`,
                      style: 'header',
                      margin: [0, 12, 0, 0],
                      alignment: 'center'
                    },
                    { image: 'src/images/gamlp.png', width: 80, alignment: 'right' },
                    { image: 'src/images/logo.jpg', width: 80, alignment: 'right' }
                  ]
                }
              ]
            ]
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
            hLineColor: () => '#000',
            vLineColor: () => '#000'
          },
          margin: [0, 0, 0, 10]
        },
        {
          table: {
            widths: ['25%', '40%', '15%', '20%'],
            body: [
              [
                { text: 'CÓDIGO', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                { text: 'DESCRIPCIÓN DEL ÍTEM', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                { text: 'UNIDAD', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                { text: 'SALDO ACTUAL', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] }
              ],
              [
                {
                  text: `${material?.codigoPartida?.codigo || ''}-${material?.codigoClase?.codigo || ''}-${material?.codigo || ''}`,
                  alignment: 'center',
                  margin: [2, 4, 2, 4]
                },
                {
                  text: material?.descripcion || 'Desconocido',
                  alignment: 'center',
                  margin: [2, 4, 2, 4]
                },
                {
                  text: material?.unidadMedida?.nombre || '',
                  alignment: 'center',
                  margin: [2, 4, 2, 4]
                },
                {
                  text: formatCantidad(saldoFinal),
                  alignment: 'center',
                  bold: true,
                  margin: [2, 4, 2, 4]
                }
              ]
            ]
          },
          layout: {
            fillColor: (rowIndex: number) => rowIndex === 0 ? '#eeeeee' : null,
            hLineWidth: () => 0.5,
            vLineWidth: () => 0.5,
            hLineColor: () => '#aaa',
            vLineColor: () => '#aaa'
          },
          margin: [0, 0, 0, 20]
        }

        ,
        {
          columns: [
            {
              width: '48%',
              table: {
                headerRows: 2,
                widths: ['25%', '35%', '40%'],
                body: [
                  [
                    {
                      text: 'ENTRADAS',
                      colSpan: 3,
                      style: 'sectionHeader',
                      alignment: 'center',
                      margin: [0, 4, 0, 4]
                    }, '', ''
                  ],
                  [
                    { text: 'ID Ingreso', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                    { text: 'Fecha Ingreso', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                    { text: 'Cantidad', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] }
                  ],
                  ...filasEntrada.map(row => row.map(cell => ({ ...cell, margin: [2, 4, 2, 4] }))),
                  [
                    { text: 'TOTAL', colSpan: 2, bold: true, alignment: 'right', margin: [2, 4, 2, 4] },
                    '',
                    { text: formatCantidad(totalEntrada), bold: true, alignment: 'right', margin: [2, 4, 2, 4] }
                  ]
                ]

              },
              layout: {
                fillColor: (rowIndex: number) => (rowIndex === 1 ? '#eeeeee' : null),
                hLineWidth: () => 0.5,
                vLineWidth: () => 0.5,
                hLineColor: () => '#aaa',
                vLineColor: () => '#aaa',
              },
            },
            {
              width: '4%',
              text: '',
            },
            {
              width: '48%',
              table: {
                headerRows: 2,
                widths: ['20%', '30%', '20%', '30%'],
                body: [
                  [
                    {
                      text: 'SALIDAS',
                      colSpan: 4,
                      style: 'sectionHeader',
                      alignment: 'center',
                      margin: [0, 4, 0, 4]
                    }, '', '', ''
                  ],
                  [
                    { text: 'ID Salida', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                    { text: 'Fecha Salida', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                    { text: 'Cantidad', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] },
                    { text: 'Destino', style: 'tableHeader', alignment: 'center', margin: [2, 4, 2, 4] }
                  ],
                  ...filasSalida.map(row => row.map(cell => ({ ...cell, margin: [2, 4, 2, 4] }))),
                  [
                    { text: 'TOTAL', colSpan: 2, bold: true, alignment: 'right', margin: [2, 4, 2, 4] },
                    '',
                    { text: formatCantidad(totalSalida), bold: true, alignment: 'right', margin: [2, 4, 2, 4] },
                    ''
                  ]
                ]

              },
              layout: {
                fillColor: (rowIndex: number) => (rowIndex === 1 ? '#eeeeee' : null),
                hLineWidth: () => 0.5,
                vLineWidth: () => 0.5,
                hLineColor: () => '#aaa',
                vLineColor: () => '#aaa',
              },
            },
          ],
        },
      ],
      styles: {
        title: { fontSize: 12, bold: true },
        info: { fontSize: 9, margin: [0, 0, 0, 10] },
        sectionHeader: { fontSize: 10, bold: true },
        tableHeader: { bold: true, fontSize: 8, fillColor: '#eeeeee' },
        header: { fontSize: 10, bold: true, alignment: 'center' },
      },
      defaultStyle: {
        font: 'Helvetica',
        fontSize: 8,
      },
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

public async dashboardIngreso(gestion: string) {
  try {
    // 1️⃣ Obtener las unidades administrativas
    const existente = await this.ingresoService.UnidadAdministrativa();

    // Verificamos que tenga data
    const unidades = existente.data || [];

    // 2️⃣ Contar los ingresos por unidad
    const resultados = await Promise.all(
      unidades.map(async (unidad: any) => {
        const count = await this.IngresoRepository.count({
          where: {
            id_unidad_administrativa: unidad.id_unidad_administrativa,
            gestion,
            estado: In([1, 2]),
          },
        });

        return {
          abreviacion: unidad.abreviacion,
          descripcion: unidad.descripcion,
          conteo: count,
        };
      }),
    );

    // 3️⃣ Retornar datos listos para el dashboard
    return {
      statusCode: 200,
      message: 'Datos del dashboard obtenidos correctamente',
      data: resultados,
    };
  } catch (error) {
    console.error(error);
    throw new HttpException(
      'Error al obtener datos del dashboard de ingresos',
      HttpStatus.BAD_REQUEST,
    );
  }
}


public async dashboardSalida(gestion: string) {
  try {
    // 1️⃣ Obtener las unidades administrativas
    const existente = await this.ingresoService.UnidadAdministrativa();

    // Verificamos que tenga data
    const unidades = existente.data || [];

    // 2️⃣ Contar los ingresos por unidad
    const resultados = await Promise.all(
      unidades.map(async (unidad: any) => {
        const count = await this.SalidaRepository.count({
          where: {
            id_unidad_administrativa: unidad.id_unidad_administrativa,
            gestion,
            estado: In([1, 2]),
          },
        });

        return {
          abreviacion: unidad.abreviacion,
          descripcion: unidad.descripcion,
          conteo: count,
        };
      }),
    );

    // 3️⃣ Retornar datos listos para el dashboard
    return {
      statusCode: 200,
      message: 'Datos del dashboard obtenidos correctamente',
      data: resultados,
    };
  } catch (error) {
    console.error(error);
    throw new HttpException(
      'Error al obtener datos del dashboard de ingresos',
      HttpStatus.BAD_REQUEST,
    );
  }
}


public async dashboardTipoIngreso(gestion: string) {
  try {
    // 1️⃣ Obtener todas las subopciones de ingreso
    const existente = await this.ingresoService.Subopcion_ingresoAll();

    // 2️⃣ Extraer el arreglo real
    const subopciones = existente.foundProveedor || [];

    // 3️⃣ Contar los ingresos por cada subopción
    const resultados = await Promise.all(
      subopciones.map(async (subopcion: any) => {
        const count = await this.IngresoRepository.count({
          where: {
            id_subopcion_ingreso: subopcion.id_subopcion_ingreso,
            gestion
          },
        });

        return {
          descripcion: subopcion.descripcion,
          conteo: count,
        };
      }),
    );

    // 4️⃣ Retornar datos listos para el dashboard
    return {
      statusCode: 200,
      message: 'Datos del dashboard obtenidos correctamente',
      data: resultados,
    };
  } catch (error) {
    console.error(error);
    throw new HttpException(
      'Error al obtener datos del dashboard de ingresos por tipo',
      HttpStatus.BAD_REQUEST,
    );
  }
}

public async dashboardMateriales() {
  try {
    // 1️⃣ Obtener todas las partidas
    const partidas = await this.codigoService.codigoPartida(); // aquí obtienes todas las partidas


    const listaPartidas = partidas.data || []; 
    // 3️⃣ Contar materiales por cada partida
    const resultados = await Promise.all(
      listaPartidas.map(async (partida: any) => {
        const count = await this.materialRepository.count({
          where: {
            codigoPartida: { id_codigo_partida: partida.id_codigo_partida }, // ajusta según tu relación
            estado: 1, // solo materiales activos
          },
        });

        return {
          descripcion: `${partida.codigo} - ${partida.descripcion}`,
          conteo: count,
        };
      }),
    );

    // 4️⃣ Retornar datos listos para el dashboard
    return {
      statusCode: 200,
      message: 'Datos del dashboard obtenidos correctamente',
      data: resultados,
    };
  } catch (error) {
    console.error(error);
    throw new HttpException(
      'Error al obtener datos del dashboard de materiales por partida',
      HttpStatus.BAD_REQUEST,
    );
  }
}


}