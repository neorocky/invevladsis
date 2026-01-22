import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { SegPagoService } from '../service/segpago.service';
import { RegisterSegpagoDto } from '../../dto/register-segpago.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RegisterSegpagoExample } from '../api/Segpago.api';
import { AuthGuard } from '@nestjs/passport';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Segpago')
@Controller('segpago')
export class SegpagoController {
  constructor(private readonly segPagoService: SegPagoService) {}

  @Post('register')
  @ApiOperation({ summary: 'Crear seguimiento de pago' })
  @ApiBody({
    type: RegisterSegpagoDto,
    description: 'Datos del seguimiento de pago a registrar',
    examples: RegisterSegpagoExample,
  })
  @ApiResponse({ status: 201, description: 'Seguimiento de pago creado' })
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() registerSegpago: RegisterSegpagoDto) {
    return this.segPagoService.createSegPago(registerSegpago);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener seguimiento de pago por ID' })
  @ApiResponse({ status: 200, description: 'Seguimiento de pago encontrado' })
  public async findOne(@Param('id') id: number) {
    return this.segPagoService.getSegPagoById(id);
  }

  @Get('detpago/:idDetpago')
  @ApiOperation({ summary: 'Obtener seguimiento de pago por ID de detalle' })
  @ApiResponse({ status: 200, description: 'Seguimiento de pago encontrado' })
  public async findByDetPago(@Param('idDetpago') idDetpago: number) {
    return this.segPagoService.getSegPagoByDetPago(idDetpago);
  }
}
