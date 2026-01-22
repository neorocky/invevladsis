import {   UseGuards, Controller,Put, Get, Post, Body, Patch, Param, UploadedFile, UseInterceptors,  HttpStatus, HttpCode} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { CodigoService } from '../service/codigo.service';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';

import { CodigoPartidaDto } from '../dto/codigo.dto';
import { CodigoClaseDto } from '../dto/codigo.dto';

import { EliminarCodigoPartidaDto } from '../dto/codigo.dto';
import { EliminarCodigoClaseDto } from '../dto/codigo.dto';

@Controller('codigo')
export class CodigoController {
  constructor(private readonly codigoService: CodigoService) {}

  @Post('partida')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async registrarPartida(@Body() CodigoPartidaDto: CodigoPartidaDto) {
    return await this.codigoService.registrarPartida(CodigoPartidaDto);
  }

  @Get('partida')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async codigoPartida() {
    return await this.codigoService.codigoPartida();
  }

  @Put('partida/:id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarCodigoPartida(@Param('id') id_codigo_partida: number, @Body() CodigoPartidaDto: CodigoPartidaDto) {
    return await this.codigoService.actualizarCodigoPartida(id_codigo_partida, CodigoPartidaDto);
  }

  @Patch('partida')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async eliminarCodigoPartida(@Body() EliminarCodigoPartidaDto: EliminarCodigoPartidaDto) {
    return await this.codigoService.eliminarCodigoPartida(EliminarCodigoPartidaDto);
  }

  

  @Post('clase')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async registrarClase(@Body() CodigoClaseDto: CodigoClaseDto) {
    return await this.codigoService.registrarClase(CodigoClaseDto);
  }

  @Get('clase')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async codigoClase() {
    return await this.codigoService.codigoClase();
  }

  @Get('clase/:id')
  // @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async codigoClasePartida(@Param('id') id_codigo_partida: number,) {
    return await this.codigoService.codigoClasePartida(id_codigo_partida);
  }

  @Put('clase/:id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarCodigoClase(@Param('id') id_codigo_clase: number, @Body() CodigoClaseDto: CodigoClaseDto) {
    return await this.codigoService.actualizarCodigoClase(id_codigo_clase, CodigoClaseDto);
  }

  @Patch('clase')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async eliminarCodigoClase(@Body() EliminarCodigoClaseDto: EliminarCodigoClaseDto) {
    return await this.codigoService.eliminarCodigoClase(EliminarCodigoClaseDto);
  }
}