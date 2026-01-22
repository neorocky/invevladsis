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
import { CabpagoService } from '../service/cabpago.service';
import { RegisterCabPagoDto } from '../../dto/register-cabpago.dto';
import { BuscaPlanillaDto } from '../../dto/busca-planilla.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Cabpago')
@Controller('cabpago')
export class CabpagoController {
  constructor(private readonly cabpagoService: CabpagoService) {}
  // Aquí puedes agregar los endpoints para manejar las operaciones CRUD

  @Post('register')
  @ApiOperation({ summary: 'Crea una planilla de pago' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Planilla de pago creada exitosamente',
    type: RegisterCabPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createCabPago: RegisterCabPagoDto) {
    return this.cabpagoService.createCabPago(createCabPago);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Selecciona una planilla de pago por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Planilla de pago encontrada',
    type: RegisterCabPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getCabPagoById(@Param('id') id: number) {
    return this.cabpagoService.getCabPagoById(id);
  }
  @Put(':id')
  @ApiOperation({ summary: 'Actualiza una planilla de pago por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Planilla de pago actualizada exitosamente',
    type: RegisterCabPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updateCabPago(
    @Param('id') id: number,
    @Body() updateCabPago: RegisterCabPagoDto,
  ) {
    return this.cabpagoService.updateCabPago(id, updateCabPago);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Elimina una planilla de pago por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Planilla de pago eliminada exitosamente',
    type: RegisterCabPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async deleteCabPago(@Param('id') id: number) {
    return this.cabpagoService.deleteCabPago(id);
  }
  @Post('param')
  @ApiOperation({
    summary: 'Obtiene planillas de pago por tipo de proceso y periodo',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Planillas de pago encontradas',
    type: RegisterCabPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getCabPagoByParam(@Body() buscaPlanilla: BuscaPlanillaDto) {
    return this.cabpagoService.getCabPagoByParam(buscaPlanilla);
  }
}
