import {   UseGuards, Controller,Put, Get, Post, Body, Patch, Param, UploadedFile, UseInterceptors,  HttpStatus, HttpCode} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';


import { SalidaDto } from '../dto/salida.dto';
import { SalidaService } from '../service/salida.service';
import { Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('salida')
export class SalidaController {
  constructor(private readonly salidaService: SalidaService) {}

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  // @UseGuards(AuthGuard('jwt'))
  public async registrarSalida(@Body() SalidaDto: SalidaDto) {
    return await this.salidaService.registrarSalida(SalidaDto);
  }

  @Get('')
  // @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard('jwt'))
  public async salidas() {
    return await this.salidaService.salidas();
  }


  @Post('documento')
  @UseGuards(AuthGuard('jwt'))
  async generarPDF(
    @Body() body: { id: number},
    @Res() res: Response
  ) {

  const buffer = await this.salidaService.generarPDF(body.id);

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename=ingreso-estatico.pdf',
  });

  res.end(buffer);
  }

  @Get('total_solicitud_salida_gestion/:gestion')
    @UseGuards(AuthGuard('jwt'))
  public async totalSolicitudesSalidaGestion(@Param('gestion') gestion: string,) {
    return await this.salidaService.totalSolicitudesSalidaGestion(gestion);
  }

    @Post('total_solicitud_salida_unidad')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async totalSolicitudesSalida( @Body() body: { gestion: string; id_unidad_administrativa: number }) {
    const { gestion, id_unidad_administrativa } = body;
    return await this.salidaService.totalSolicitudesSalidaUnidad(gestion, id_unidad_administrativa);
  }

  @Get('detalle/:id')
    @UseGuards(AuthGuard('jwt'))
  public async detalleSalida(@Param('id') id_salida_material: number,) {
    return await this.salidaService.detalleSalida(id_salida_material);
  }

  @Post('documento_preliminar')
@UseGuards(AuthGuard('jwt'))
async generarPDFPreliminar(
  @Body() body: any, // recibimos todo el formulario
  @Res() res: Response
) {
  const items = body.items; // los items siguen separados
  // Aquí pasas todo el body menos items a tu servicio, según lo que necesites
  const buffer = await this.salidaService.generarPDFPreliminar(body, items);

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename=ingreso-estatico.pdf',
  });

  res.end(buffer);
}

}



