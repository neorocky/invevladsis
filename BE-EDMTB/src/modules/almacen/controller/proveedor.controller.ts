import {   UseGuards, Controller,Put, Get, Post, Body, Patch, Param, UploadedFile, UseInterceptors,  HttpStatus, HttpCode} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { ProveedorService } from '../service/proveedor.service';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';
import { ProveedorDto } from '../dto/proveedor.dto';
import { EliminarProveedorDto } from '../dto/proveedor.dto';
@Controller('proveedor')
export class ProveedorController {
  constructor(private readonly proveedorService: ProveedorService) {}

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async registrarProveedor(@Body() ProveedorDto: ProveedorDto) {
    return await this.proveedorService.registrarProveedor(ProveedorDto);
  }

  @Get('')
  // @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard('jwt'))
  public async proveedores() {
    return await this.proveedorService.proveedores();
  }

  @Put(':id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarProveedor(@Param('id') id_proveedor: number, @Body() ProveedorDto: ProveedorDto) {
    return await this.proveedorService.actualizarProveedor(id_proveedor, ProveedorDto);
  }

  @Patch('')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async eliminarProveedor(@Body() EliminarProveedorDto: EliminarProveedorDto) {
    return await this.proveedorService.eliminarProveedor(EliminarProveedorDto);
  }
}