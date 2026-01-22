import {
  Controller,
  Get,
  Res,
  HttpException,
  HttpStatus,
  UseGuards,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { Response } from 'express';
import { ReportesService } from '../service/reportes.service';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Reportes')
@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('hola-mundo')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Genera y descarga un PDF con "HOLA MUNDO"' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'PDF generado y descargado exitosamente',
  })
  public async downloadHolaMundoPDF(@Res() res: Response) {
    try {
      // Limpiar archivos temporales antiguos
      this.reportesService.cleanTempFiles();

      // Generar el PDF
      const filePath = await this.reportesService.createHolaMundoPDF();

      // Descargar el PDF
      const fileBuffer = this.reportesService.downloadPDF(filePath);

      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="hola-mundo.pdf"',
        'Content-Length': fileBuffer.length,
      });

      res.send(fileBuffer);
    } catch {
      throw new HttpException(
        'Error al generar el reporte PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('prefactura/:id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Genera y descarga la prefactura en forma pdf' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'PDF generado y descargado exitosamente',
  })
  public async downloadPrefactura(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    try {
      // Limpiar archivos temporales antiguos
      this.reportesService.cleanTempFiles();

      // Generar el PDF con el ID del DetPago
      const filePath = await this.reportesService.createPrefactura(id);

      // Descargar el PDF
      const fileBuffer = this.reportesService.downloadPDF(filePath);

      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="prefactura-${id}.pdf"`,
        'Content-Length': fileBuffer.length,
      });

      res.send(fileBuffer);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      throw new HttpException(
        `Error al generar el reporte PDF: ${message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('generate')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Solo genera un PDF sin descargarlo (para testing)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'PDF generado exitosamente',
  })
  public async generateHolaMundoPDF() {
    try {
      const filePath = await this.reportesService.createHolaMundoPDF();
      return {
        message: 'PDF generado exitosamente',
        filePath: filePath,
        timestamp: new Date().toISOString(),
      };
    } catch {
      throw new HttpException(
        'Error al generar el PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('titulo-valor-txt')
  @ApiOperation({
    summary: 'Genera y descarga un archivo TXT con "titulo" y "valor"',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Archivo TXT generado y descargado exitosamente',
  })
  public async downloadTituloValorTXT(@Res() res: Response) {
    try {
      // Limpiar archivos temporales antiguos
      this.reportesService.cleanTempFiles();

      // Generar el archivo TXT
      const filePath = await this.reportesService.createTituloValorTXT();

      // Descargar el archivo TXT
      const fileBuffer = this.reportesService.downloadTXT(filePath);

      res.set({
        'Content-Type': 'text/plain',
        'Content-Disposition': 'attachment; filename="titulo-valor.txt"',
        'Content-Length': fileBuffer.length,
      });

      res.send(fileBuffer);
    } catch {
      throw new HttpException(
        'Error al generar el archivo TXT',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('generate-txt')
  @ApiOperation({
    summary: 'Solo genera un archivo TXT sin descargarlo (para testing)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Archivo TXT generado exitosamente',
  })
  public async generateTituloValorTXT() {
    try {
      const filePath = await this.reportesService.createTituloValorTXT();
      return {
        message: 'Archivo TXT generado exitosamente',
        filePath: filePath,
        timestamp: new Date().toISOString(),
      };
    } catch {
      throw new HttpException(
        'Error al generar el archivo TXT',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('prefactura-completa/:idCabpago')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary: 'Genera y descarga todas las prefacturas de una cabecera de pago',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description:
      'PDF con todas las prefacturas generado y descargado exitosamente',
  })
  public async downloadPrefacturaCompleta(
    @Param('idCabpago', ParseIntPipe) idCabpago: number,
    @Res() res: Response,
  ) {
    try {
      // Limpiar archivos temporales antiguos
      this.reportesService.cleanTempFiles();

      // Generar el PDF con todos los DetPagos del idCabpago
      const filePath =
        await this.reportesService.createPrefacturaCompleta(idCabpago);

      // Descargar el PDF
      const fileBuffer = this.reportesService.downloadPDF(filePath);

      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="prefactura-completa-${idCabpago}.pdf"`,
        'Content-Length': fileBuffer.length,
      });

      res.send(fileBuffer);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      throw new HttpException(
        `Error al generar el reporte PDF completo: ${message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('detpagos-txt/:idCabpago')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({
    summary:
      'Genera y descarga un archivo TXT con información completa de DetPagos',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description:
      'Archivo TXT con información de DetPagos generado y descargado exitosamente',
  })
  public async downloadDetPagosTXT(
    @Param('idCabpago', ParseIntPipe) idCabpago: number,
    @Res() res: Response,
  ) {
    try {
      // Limpiar archivos temporales antiguos
      this.reportesService.cleanTempFiles();

      // Generar el archivo TXT con todos los DetPagos del idCabpago
      const filePath = await this.reportesService.createDetPagosTXT(idCabpago);

      // Descargar el archivo TXT
      const fileBuffer = this.reportesService.downloadTXT(filePath);

      res.set({
        'Content-Type': 'text/plain',
        'Content-Disposition': `attachment; filename="detpagos-${idCabpago}.txt"`,
        'Content-Length': fileBuffer.length,
      });

      res.send(fileBuffer);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      throw new HttpException(
        `Error al generar el archivo TXT: ${message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
