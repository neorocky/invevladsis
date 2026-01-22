import {
  Controller,
  HttpCode,
  Post,
  UseGuards,
  Body,
  Delete,
  Get,
  HttpStatus,
  Param,
  Put,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { CabeceraNominaService } from '../service/cabecera-nomina.service';
import { CabeceraNominaDto } from '../dto/cabecera-nomina.dto';

import { Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('cabecera_nomina')
export class CabeceraNominaController {

  constructor(private readonly cabeceraNominaService: CabeceraNominaService) {}

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  // @UseGuards(AuthGuard('jwt'))
  public async registrar(@Body() CabeceraNominaDto: CabeceraNominaDto) {
    return await this.cabeceraNominaService.registrar(CabeceraNominaDto);
  }


  @Get('/:id')
  // @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard('jwt'))
  public async obtener(@Param('id') id_tipo_personal: number,) {
    return await this.cabeceraNominaService.obtener(id_tipo_personal);
  }



  @Post('documento')
  async generarPDF(
    @Body() body: { id: number},
    @Res() res: Response
  ) {

    const buffer = await this.cabeceraNominaService.generarPDF(body.id);

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename=ingreso-estatico.pdf',
  });

  res.end(buffer);
}

}
