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

import { CabeceraNominaService } from '../service/cabecera-nominca.service';
// import { RegisterCabPagoDto } from '../../dto/register-cabpago.dto';
import { Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('cabecera_nomina')
export class CabeceraNominaController {

  constructor(private readonly cabeceraNominaService: CabeceraNominaService) {}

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
