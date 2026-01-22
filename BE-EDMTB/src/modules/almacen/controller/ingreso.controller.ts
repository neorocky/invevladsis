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

import { IngresoService } from '../service/ingreso.service';
import { IngresoDto } from '../dto/ingresodto';
import { DetalleIngresoDto } from '../dto/detalleIngreso.dto';
import { Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('ingreso')
export class IngresoController {
  constructor(private readonly ingresoService: IngresoService) {}

  @Post('total_solicitud_ingreso_unidad')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async totalSolicitudesIngreso( @Body() body: { gestion: string; id_unidad_administrativa: number }) {
    const { gestion, id_unidad_administrativa } = body;
    return await this.ingresoService.totalSolicitudesIngreso(gestion, id_unidad_administrativa);
  }

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async registrarIngreso(@Body() IngresoDto: IngresoDto) {
    return await this.ingresoService.registrarIngreso(IngresoDto);
  }

  @Post('finalizar')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async finalizarSolicitud(@Body() DetalleIngresoDto: DetalleIngresoDto) {
    return await this.ingresoService.finalizarSolicitud(DetalleIngresoDto);
  }

  @Get('')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async ingresos() {
    return await this.ingresoService.ingresos();
  }

  @Get('opcion')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async opcion_ingreso() {
    return await this.ingresoService.opcion_ingreso();
  }

  @Get('subopcion/:id')
    @UseGuards(AuthGuard('jwt'))
  public async Subopcion_ingreso(@Param('id') id_opcion_ingreso: number,) {
    return await this.ingresoService.Subopcion_ingreso(id_opcion_ingreso);
  }

  @Get('unidad_administrativa')
    @UseGuards(AuthGuard('jwt'))
  public async UnidadAdministrativa() {
    return await this.ingresoService.UnidadAdministrativa();
  }

  @Get('total_solicitud_ingreso_gestion/:gestion')
    @UseGuards(AuthGuard('jwt'))
  public async totalSolicitudesIngresoGestion(@Param('gestion') gestion: string,) {
    return await this.ingresoService.totalSolicitudesIngresoGestion(gestion);
  }

  @Get('detalle/:id')
    @UseGuards(AuthGuard('jwt'))
  public async detalleIngreso(@Param('id') id_ingreso_material: number,) {
    return await this.ingresoService.detalleIngreso(id_ingreso_material);
  }


  @Put(':id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarIngreso(@Param('id') id_ingreso_material: number, @Body() IngresoDto: IngresoDto) {
    return await this.ingresoService.actualizarIngreso(id_ingreso_material, IngresoDto);
  }

@Post('documento_preliminar')
  @UseGuards(AuthGuard('jwt'))
  async generarPDFPreliminar(
    @Body() body: { id: number; items: any[] },
    @Res() res: Response
  ) {

    const buffer = await this.ingresoService.generarPDFPreliminar(body.id, body.items);

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename=ingreso-estatico.pdf',
  });

  res.end(buffer);
}

@Post('documento')
  // @UseGuards(AuthGuard('jwt'))
  async generarPDF(
    @Body() body: { id: number},
    @Res() res: Response
  ) {

    const buffer = await this.ingresoService.generarPDF(body.id);

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename=ingreso-estatico.pdf',
  });

  res.end(buffer);
}

}

// PARA GENERAR PDF COMANDO EN NODE
// npm install pdfmake





// {
// "fullName" : "aldair",
//   "email":"aldair@gmail.com",
//   "password" : "Aa123456@",
//   "phone" : "12345678",
//   "roleId":1,
//   "hireDate":"2025-06-24"
// }

// {
// "user":{
// "fullName": "aldair",
// "email": "aldair@gmail.com",
// "phone": "12345678",
// "roleId": 1,
// "hireDate": "2025-06-24"
// },
// "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImVtYWlsIjoiYWxkYWlyQGdtYWlsLmNvbSIsImlhdCI6MTc1MDc5MzMxNywiZXhwIjoxNzUwNzk2OTE3fQ.JrXQ1KqtDJlliYy897fwg2Y8b_1YpzR0lym6fUtTjVE"
// }




// {
// "user":[
// ],
// "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImVtYWlsIjoiYWxkYWlyQGdtYWlsLmNvbSIsImlhdCI6MTc1MDc5MzU3MCwiZXhwIjoxNzUwNzk3MTcwfQ.Qx2Z12yecX3EIAlfZo9Bbcmu2wz5ddsqVVM4n0GsvUs"
// }