import {   UseGuards,Put, Controller, Get, Post, Body, Patch, Param, UploadedFile, UseInterceptors,  HttpStatus, HttpCode} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { MaterialService } from '../service/material.service';
import { MaterialDto } from '../dto/material.dto';
import { EliminarMaterialDto } from '../dto/material.dto';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';
import { Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('material')
export class MaterialController {
  constructor(private readonly materialService: MaterialService) {}

  @Post('')
  // @HttpCode(HttpStatus.CREATED)
  // @UseGuards(AuthGuard('jwt'))
  public async create(@Body() MaterialDto: MaterialDto) {
    return await this.materialService.registrarMaterial(MaterialDto);
  }

  @Get('')
  // @UseGuards(AuthGuard('jwt'))
  async material() {
    return await this.materialService.material();
  }

  @Get('cantidad/:id')
  @UseGuards(AuthGuard('jwt'))
  public async cantidadMaterial(@Param('id') id_codigo_clase: number,) {
    return await this.materialService.cantidadMaterial(id_codigo_clase);
  }

  @Put(':id')
  // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async actualizarMaterial(@Param('id') id_material: number, @Body() MaterialDto: MaterialDto) {
    return await this.materialService.actualizarMaterial(id_material, MaterialDto);
  }

  @Patch('')
    // @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async eliminarMaterial(@Body() EliminarMaterialDto: EliminarMaterialDto) {
    return await this.materialService.eliminarMaterial(EliminarMaterialDto);
  }

  // @Post('reporte')
  // async generarPDF(
  //   @Body() body: {
  //     reporte: {
  //       tipoReporte: string,
  //       fechaInicio: string,
  //       fechaFin: string,
  //       materiales?: number[]
  //     }
  //   },
  //   @Res() res: Response
  // ) {
  //   const buffer = await this.materialService.generarPDF(body.reporte);
  //   res.set({
  //     'Content-Type': 'application/pdf',
  //     'Content-Disposition': 'inline; filename=reporte-material.pdf',
  //   });
  //   res.end(buffer);
  // }

  @Post('toma_inventario')
  async tomaInventario(
    @Body() body: {
      reporte: {
        fechaInicio: string,
        fechaFin: string,
      }
    },
    @Res() res: Response
  ) {
    const buffer = await this.materialService.tomaInventario(body.reporte);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename=reporte-material.pdf',
    });
    res.end(buffer);
  }


  @Post('existencia_actuales')
  async existenciaActuales(
    @Body() body: {
      reporte: {
        fechaFin: string,
      }
    },
    @Res() res: Response
  ) {
    const buffer = await this.materialService.existenciaActuales(body.reporte);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename=reporte-material.pdf',
    });
    res.end(buffer);
  }

  @Post('kardex')
  async kardex(
    @Body() body: {
      reporte: {
        id_material: number,
      }
    },
    @Res() res: Response
  ) {
    const buffer = await this.materialService.kardex(body.reporte);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename=reporte-material.pdf',
    });
    res.end(buffer);
  }


  @Get('dashboard_ingreso/:gestion')
  @UseGuards(AuthGuard('jwt'))
  public async dashboardIngreso(@Param('gestion') gestion: string,) {
    return await this.materialService.dashboardIngreso(gestion);
  }

  @Get('dashboard_salida/:gestion')
  @UseGuards(AuthGuard('jwt'))
  public async dashboarSalida(@Param('gestion') gestion: string,) {
    return await this.materialService.dashboardSalida(gestion);
  }

  @Get('dashboard_tipo_ingreso/:gestion')
  @UseGuards(AuthGuard('jwt'))
  public async dashboardTipoIngreso(@Param('gestion') gestion: string,) {
    return await this.materialService.dashboardTipoIngreso(gestion);
  }

  @Get('dashboard_materiales')
  @UseGuards(AuthGuard('jwt'))
  public async dashboardMateriales() {
    return await this.materialService.dashboardMateriales();
  }
}