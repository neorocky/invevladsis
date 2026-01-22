import {
  Controller,
  HttpStatus,
  Post,
  Body,
  UseGuards,
  HttpCode,
  Get,
  Put,
  Param,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RegisterDetPagoDto } from '../../dto/register-detpago.dto';
import { EstadoDetpagoDto } from '../../dto/register-detpago.dto';
import { DetpagoService } from '../service/detpago.service';
import { AuthGuard } from '@nestjs/passport';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Detpago')
@Controller('detpago')
export class DetpagoController {
  constructor(private readonly detpagoService: DetpagoService) {}
  // Aquí puedes agregar los endpoints para manejar las operaciones CRUD

  @Post('register')
  @ApiOperation({ summary: 'Crea un detalle de pago' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Detalle de pago creado exitosamente',
    type: RegisterDetPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createDetPago: RegisterDetPagoDto) {
    return this.detpagoService.createDetPago(createDetPago);
  }
  @Get('detalle/:id')
  @ApiOperation({ summary: 'Selecciona un detalle de pago por ID de planilla' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Detalle de pago encontrado',
    type: RegisterDetPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getDetPagoByPlanilla(
    @Param('id') id: number,
    @Query() query: PaginationQueryDto,
  ) {
    return this.detpagoService.getDetPagoByPlanilla(id, query);
  }

  @Get('empresa/:id')
  @ApiOperation({ summary: 'Selecciona un detalle de pago por ID de empresa' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Detalle de pago encontrado',
    type: RegisterDetPagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getDetPagoByEmpresa(
    @Param('id') id: number,
    @Query() query: PaginationQueryDto,
  ) {
    return this.detpagoService.getDetPagoByEmpresa(id, query);
  }
  @Put(':id')
  @ApiOperation({ summary: 'Actualiza el estado de un detalle de pago por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Detalle de pago actualizado exitosamente',
    type: EstadoDetpagoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updateDetPagoEstado(
    @Param('id') id: number,
    @Body() updateDetPago: EstadoDetpagoDto,
  ) {
    return this.detpagoService.updateDetPagoEstado(id, updateDetPago);
  }
}
