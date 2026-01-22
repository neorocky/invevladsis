import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as PDFDocument from 'pdfkit';
import * as fs from 'fs';
import * as path from 'path';
import { DetPago } from '../../detpago/entity/detpago.entity';

@Injectable()
export class ReportesService {
  private readonly tempDir = path.join(process.cwd(), 'temp');

  constructor(
    @InjectRepository(DetPago)
    private detPagoRepository: Repository<DetPago>,
  ) {
    // Crear directorio temporal si no existe
    if (!fs.existsSync(this.tempDir)) {
      fs.mkdirSync(this.tempDir, { recursive: true });
    }
  }

  public async createHolaMundoPDF(): Promise<string> {
    const fileName = `hola-mundo-${Date.now()}.pdf`;
    const filePath = path.join(this.tempDir, fileName);

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);
      doc.fontSize(20).text('HOLA MUNDO', 100, 100);
      doc.end();

      stream.on('finish', () => {
        resolve(filePath);
      });

      stream.on('error', (error) => {
        reject(error);
      });
    });
  }

  public async createPrefactura(id: number): Promise<string> {
    const fileName = `preFactura-${id}-${Date.now()}.pdf`;
    const filePath = path.join(this.tempDir, fileName);

    // Buscar el DetPago con sus relaciones
    const detPago = await this.detPagoRepository.findOne({
      where: { id },
      relations: ['cabPago', 'auto', 'empresa'],
    });

    if (!detPago) {
      throw new Error(`No se encontró DetPago con ID: ${id}`);
    }

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // Título de la prefactura
      doc.fontSize(16).text('PRE FACTURA', 250, 50);
      doc.fontSize(12).text(`Nro. ${detPago.id}`, 270, 70);

      // Información del DetPago
      let yPosition = 120;
      doc.fontSize(14).text('INFORMACIÓN DEL PAGO', 50, yPosition);

      yPosition += 30;
      doc.fontSize(10);
      doc.text(`ID Detalle Pago: ${detPago.id}`, 50, yPosition);

      yPosition += 20;
      doc.text(`ID Cabecera Pago: ${detPago.idCabpago}`, 50, yPosition);

      yPosition += 20;
      doc.text(`Monto Bs: ${detPago.montoBs}`, 50, yPosition);

      yPosition += 20;
      doc.text(`Monto UFV: ${detPago.montoUfv}`, 50, yPosition);

      yPosition += 20;
      doc.text(`Descuento Bs: ${detPago.descuentoBs}`, 50, yPosition);

      yPosition += 20;
      doc.text(
        `Fecha UFV: ${detPago.fechaUfv.toLocaleDateString()}`,
        50,
        yPosition,
      );

      yPosition += 20;
      doc.text(`Estado: ${detPago.estado}`, 50, yPosition);

      yPosition += 20;
      doc.text(
        `Fecha Creación: ${detPago.creationDate.toLocaleDateString()}`,
        50,
        yPosition,
      );

      // Información de la empresa (si existe)
      if (detPago.empresa) {
        yPosition += 40;
        doc.fontSize(14).text('INFORMACIÓN DE LA EMPRESA', 50, yPosition);
        yPosition += 30;
        doc.fontSize(10);
        doc.text(`ID Empresa: ${detPago.empresa.id}`, 50, yPosition);
        yPosition += 20;
        doc.text(
          `Razón Social: ${detPago.empresa.razonSocial || 'N/A'}`,
          50,
          yPosition,
        );
        yPosition += 20;
        doc.text(`NIT: ${detPago.empresa.nroId || 'N/A'}`, 50, yPosition);
        yPosition += 20;
        doc.text(
          `Representante Legal: ${detPago.empresa.repLegal || 'N/A'}`,
          50,
          yPosition,
        );
      }

      // Información del auto (si existe)
      if (detPago.auto) {
        yPosition += 40;
        doc.fontSize(14).text('INFORMACIÓN DEL VEHÍCULO', 50, yPosition);
        yPosition += 30;
        doc.fontSize(10);
        doc.text(`ID Auto: ${detPago.auto.id}`, 50, yPosition);
        yPosition += 20;
        doc.text(
          `Correlativo: ${detPago.auto.correlativo || 'N/A'}`,
          50,
          yPosition,
        );
        yPosition += 20;
        doc.text(
          `Representante Legal: ${detPago.auto.repLegal || 'N/A'}`,
          50,
          yPosition,
        );
        yPosition += 20;
        doc.text(`Monto UFV: ${detPago.auto.montoUFV || 'N/A'}`, 50, yPosition);
      }

      doc.end();

      stream.on('finish', () => {
        resolve(filePath);
      });

      stream.on('error', (error) => {
        reject(error);
      });
    });
  }

  public async createPrefacturaCompleta(idCabpago: number): Promise<string> {
    const fileName = `preFacturaCompleta-${idCabpago}-${Date.now()}.pdf`;
    const filePath = path.join(this.tempDir, fileName);

    // Buscar todos los DetPago relacionados al idCabpago con sus relaciones
    const detPagos = await this.detPagoRepository.find({
      where: { idCabpago },
      relations: ['cabPago', 'auto', 'empresa'],
    });

    if (!detPagos || detPagos.length === 0) {
      throw new Error(
        `No se encontraron DetPagos para idCabpago: ${idCabpago}`,
      );
    }

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      detPagos.forEach((detPago, index) => {
        // Si no es la primera página, agregar una nueva página
        if (index > 0) {
          doc.addPage();
        }

        // Título de la prefactura
        doc.fontSize(16).text('PRE FACTURA COMPLETA', 220, 50);
        doc.fontSize(12).text(`Cabecera Nro. ${idCabpago}`, 250, 70);
        doc.fontSize(12).text(`Detalle Nro. ${detPago.id}`, 250, 85);
        doc
          .fontSize(10)
          .text(`Página ${index + 1} de ${detPagos.length}`, 250, 100);

        // Información del DetPago
        let yPosition = 140;
        doc.fontSize(14).text('INFORMACIÓN DEL PAGO', 50, yPosition);

        yPosition += 30;
        doc.fontSize(10);
        doc.text(`ID Detalle Pago: ${detPago.id}`, 50, yPosition);

        yPosition += 20;
        doc.text(`ID Cabecera Pago: ${detPago.idCabpago}`, 50, yPosition);

        yPosition += 20;
        doc.text(`Monto Bs: ${detPago.montoBs}`, 50, yPosition);

        yPosition += 20;
        doc.text(`Monto UFV: ${detPago.montoUfv}`, 50, yPosition);

        yPosition += 20;
        doc.text(`Descuento Bs: ${detPago.descuentoBs}`, 50, yPosition);

        yPosition += 20;
        doc.text(
          `Fecha UFV: ${detPago.fechaUfv.toLocaleDateString()}`,
          50,
          yPosition,
        );

        yPosition += 20;
        doc.text(`Estado: ${detPago.estado}`, 50, yPosition);

        yPosition += 20;
        doc.text(
          `Fecha Creación: ${detPago.creationDate.toLocaleDateString()}`,
          50,
          yPosition,
        );

        // Información de la empresa (si existe)
        if (detPago.empresa) {
          yPosition += 40;
          doc.fontSize(14).text('INFORMACIÓN DE LA EMPRESA', 50, yPosition);
          yPosition += 30;
          doc.fontSize(10);
          doc.text(`ID Empresa: ${detPago.empresa.id}`, 50, yPosition);
          yPosition += 20;
          doc.text(
            `Razón Social: ${detPago.empresa.razonSocial || 'N/A'}`,
            50,
            yPosition,
          );
          yPosition += 20;
          doc.text(`NIT: ${detPago.empresa.nroId || 'N/A'}`, 50, yPosition);
          yPosition += 20;
          doc.text(
            `Representante Legal: ${detPago.empresa.repLegal || 'N/A'}`,
            50,
            yPosition,
          );
        }

        // Información del auto (si existe)
        if (detPago.auto) {
          yPosition += 40;
          doc.fontSize(14).text('INFORMACIÓN DEL VEHÍCULO', 50, yPosition);
          yPosition += 30;
          doc.fontSize(10);
          doc.text(`ID Auto: ${detPago.auto.id}`, 50, yPosition);
          yPosition += 20;
          doc.text(
            `Correlativo: ${detPago.auto.correlativo || 'N/A'}`,
            50,
            yPosition,
          );
          yPosition += 20;
          doc.text(
            `Representante Legal: ${detPago.auto.repLegal || 'N/A'}`,
            50,
            yPosition,
          );
          yPosition += 20;
          doc.text(
            `Monto UFV: ${detPago.auto.montoUFV || 'N/A'}`,
            50,
            yPosition,
          );
        }
      });

      doc.end();

      stream.on('finish', () => {
        resolve(filePath);
      });

      stream.on('error', (error) => {
        reject(error);
      });
    });
  }

  public downloadPDF(filePath: string): Buffer {
    if (!fs.existsSync(filePath)) {
      throw new Error('Archivo no encontrado');
    }

    const fileBuffer = fs.readFileSync(filePath);

    // Eliminar archivo temporal después de leerlo
    setTimeout(() => {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }, 1000);

    return fileBuffer;
  }

  public async createTituloValorTXT(): Promise<string> {
    const fileName = `titulo-valor-${Date.now()}.txt`;
    const filePath = path.join(this.tempDir, fileName);

    const content = 'titulo\nvalor';

    return new Promise((resolve, reject) => {
      fs.writeFile(filePath, content, 'utf8', (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(filePath);
        }
      });
    });
  }

  public downloadTXT(filePath: string): Buffer {
    if (!fs.existsSync(filePath)) {
      throw new Error('Archivo no encontrado');
    }

    const fileBuffer = fs.readFileSync(filePath);

    // Eliminar archivo temporal después de leerlo
    setTimeout(() => {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }, 1000);

    return fileBuffer;
  }

  public cleanTempFiles(): void {
    // Limpiar archivos temporales más antiguos de 1 hora
    const oneHourAgo = Date.now() - 60 * 60 * 1000;

    if (fs.existsSync(this.tempDir)) {
      const files = fs.readdirSync(this.tempDir);
      files.forEach((file) => {
        const filePath = path.join(this.tempDir, file);
        const stats = fs.statSync(filePath);
        if (stats.mtime.getTime() < oneHourAgo) {
          fs.unlinkSync(filePath);
        }
      });
    }
  }

  public async createDetPagosTXT(idCabpago: number): Promise<string> {
    const fileName = `detpagos-${idCabpago}-${Date.now()}.txt`;
    const filePath = path.join(this.tempDir, fileName);

    // Buscar todos los DetPago relacionados al idCabpago con sus relaciones
    const detPagos = await this.detPagoRepository.find({
      where: { idCabpago },
      relations: ['cabPago', 'auto', 'empresa'],
    });

    if (!detPagos || detPagos.length === 0) {
      throw new Error(
        `No se encontraron DetPagos para idCabpago: ${idCabpago}`,
      );
    }

    let content = '';
    content += '========================================\n';
    content += '         REPORTE DE DETALLE PAGOS       \n';
    content += '========================================\n';
    content += `Cabecera de Pago ID: ${idCabpago}\n`;
    content += `Fecha de Generación: ${new Date().toLocaleString()}\n`;
    content += `Total de Registros: ${detPagos.length}\n`;
    content += '========================================\n\n';

    detPagos.forEach((detPago, index) => {
      content += `--- REGISTRO ${index + 1} de ${detPagos.length} ---\n`;
      content += `ID Detalle Pago: ${detPago.id}\n`;
      content += `ID Cabecera Pago: ${detPago.idCabpago}\n`;
      content += `ID Auto: ${detPago.idAuto}\n`;
      content += `ID Empresa: ${detPago.idEmp}\n`;
      content += `Monto Bs: ${detPago.montoBs}\n`;
      content += `Monto UFV: ${detPago.montoUfv}\n`;
      content += `Descuento Bs: ${detPago.descuentoBs}\n`;
      content += `Fecha UFV: ${detPago.fechaUfv.toLocaleDateString()}\n`;
      content += `Estado: ${detPago.estado}\n`;
      content += `Usuario Creación: ${detPago.creationUser || 'N/A'}\n`;
      content += `Fecha Creación: ${detPago.creationDate.toLocaleString()}\n`;
      content += `Fecha Edición: ${
        detPago.editionDate ? detPago.editionDate.toLocaleString() : 'N/A'
      }\n`;

      // Información de la empresa
      if (detPago.empresa) {
        content += '\n--- INFORMACIÓN DE LA EMPRESA ---\n';
        content += `ID Empresa: ${detPago.empresa.id}\n`;
        content += `Razón Social: ${detPago.empresa.razonSocial}\n`;
        content += `Tipo ID: ${detPago.empresa.tipoId}\n`;
        content += `Número ID: ${detPago.empresa.nroId}\n`;
        content += `Representante Legal: ${
          detPago.empresa.repLegal || 'N/A'
        }\n`;
        content += `CI Rep. Legal: ${detPago.empresa.ciRepLegal || 'N/A'}\n`;
        content += `Fecha Inicio: ${
          detPago.empresa.fechaInicio
            ? detPago.empresa.fechaInicio.toLocaleDateString()
            : 'N/A'
        }\n`;
        content += `Rubro: ${detPago.empresa.rubro || 'N/A'}\n`;
        content += `Teléfono: ${detPago.empresa.telefono || 'N/A'}\n`;
      }

      // Información del auto
      if (detPago.auto) {
        content += '\n--- INFORMACIÓN DEL VEHÍCULO ---\n';
        content += `ID Auto: ${detPago.auto.id}\n`;
        content += `Correlativo: ${detPago.auto.correlativo}\n`;
        content += `ID Empresa: ${detPago.auto.idEmpresa}\n`;
        content += `Representante Legal: ${detPago.auto.repLegal}\n`;
        content += `CI Rep. Legal: ${detPago.auto.ciRepLegal}\n`;
        content += `Dirección Rep. Legal: ${detPago.auto.dirRepLegal}\n`;
        content += `Número Poder: ${detPago.auto.nroPoder}\n`;
        content += `ID Espacio: ${detPago.auto.idEspacio}\n`;
        content += `Código Actividad: ${detPago.auto.codActividad}\n`;
        content += `Monto UFV: ${detPago.auto.montoUFV}\n`;
        content += `Fecha Inicio: ${detPago.auto.fecInicio.toLocaleDateString()}\n`;
        content += `Fecha Fin: ${detPago.auto.fecFin.toLocaleDateString()}\n`;
        content += `Fecha Firma: ${detPago.auto.fecFirma.toLocaleDateString()}\n`;
        content += `Estado: ${detPago.auto.estado}\n`;
        content += `Usuario Creación: ${detPago.auto.creationUser}\n`;
      }

      content += '\n========================================\n\n';
    });

    content += `FIN DEL REPORTE - Total registros procesados: ${detPagos.length}\n`;

    return new Promise((resolve, reject) => {
      fs.writeFile(filePath, content, 'utf8', (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(filePath);
        }
      });
    });
  }
}
