import {   UseGuards, Controller,Put, Get, Post, Body, Patch, Param, UploadedFile, UseInterceptors,  HttpStatus, HttpCode} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { UnidadMedidaService } from '../service/unidadMedida.service';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';

import { UnidadMedidaDto } from '../dto/unidadMedida.dto';
import { EliminarUnidadMedidaDto } from '../dto/unidadMedida.dto';

@Controller('unidad_medida')
export class UnidadMedidaController {
  constructor(private readonly unidadMedidaService: UnidadMedidaService) {}

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async registrarProveedor(@Body() UnidadMedidaDto: UnidadMedidaDto) {
    return await this.unidadMedidaService.registrarProveedor(UnidadMedidaDto);
  }

  @Get('')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async unidadesMedidas() {
    return await this.unidadMedidaService.unidadesMedidas();
  }

  @Put(':id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarUnidadMedida(@Param('id') id_unidad_medida: number, @Body() UnidadMedidaDto: UnidadMedidaDto) {
    return await this.unidadMedidaService.actualizarUnidadMedida(id_unidad_medida, UnidadMedidaDto);
  }

  @Patch('')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async eliminarUnidadMedida(@Body() EliminarUnidadMedidaDto: EliminarUnidadMedidaDto) {
    return await this.unidadMedidaService.eliminarUnidadMedida(EliminarUnidadMedidaDto);
  }
}