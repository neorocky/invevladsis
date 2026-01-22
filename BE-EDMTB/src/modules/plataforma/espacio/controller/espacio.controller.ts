import {
  Controller,
  Body,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
  Get,
  Param,
  Put,
  Query,
  Delete,
} from '@nestjs/common';
import { EspacioService } from '../service/espacio.service';
import { RegisterEspacioDto } from '../../dto/register-espacio.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import {
  ApiQueryPage,
  ApiQueryTake,
  ApiQuerySearch,
} from 'src/common/api/pagination-query.api';
import {
  RegisterEspacioExample,
  UpdateEspacioExample,
} from '../../api/Espacio.api';
import {
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';
import { ListaEspacioDto } from '../../dto/lista-espacio.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Espacio')
@Controller('espacio')
export class EspacioController {
  constructor(private readonly espacioService: EspacioService) {}
  @Post('register')
  @ApiOperation({ summary: 'Crea una espacio comercial' })
  @ApiBody({
    type: RegisterEspacioDto,
    description: 'Datos de la espacio a registrar',
    examples: RegisterEspacioExample,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Espacio creado exitosamente',
    type: RegisterEspacioDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Bad request',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createEspacio: RegisterEspacioDto) {
    return this.espacioService.createEspacio(createEspacio);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Selecciona un espacio comercial por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Espacio encontrado',
    type: RegisterEspacioDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getEspacioById(@Param('id') id: number) {
    return this.espacioService.getEspacioById(id);
  }
  @Put(':id')
  @ApiOperation({ summary: 'Actualiza un espacio comercial por ID' })
  @ApiBody({
    type: RegisterEspacioDto,
    description: 'Datos de la espacio a actualizar',
    examples: UpdateEspacioExample,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Espacio actualizado exitosamente',
    type: RegisterEspacioDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Espacio no encontrado',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updateEspacio(
    @Param('id') id: number,
    @Body() updateEspacio: RegisterEspacioDto,
  ) {
    return this.espacioService.updateEspacio(id, updateEspacio);
  }
  @Post('search')
  @ApiOperation({
    summary:
      'Obtiene todos los espacios comerciales en base a parametros de busqueda',
  })
  @ApiQuery({ ...ApiQueryPage })
  @ApiQuery({ ...ApiQueryTake })
  @ApiQuery({ ...ApiQuerySearch })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de espacios comerciales',
    type: RegisterEspacioDto,
    isArray: true,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getAllEspacios(
    @Body() listaEspacioDto: ListaEspacioDto,
    @Query() query: PaginationQueryDto,
  ) {
    return this.espacioService.getAllEspacios(listaEspacioDto, query);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Elimina un espacio comercial por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Espacio eliminado exitosamente',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Espacio no encontrado',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async deleteEspacio(@Param('id') id: number) {
    return this.espacioService.deleteEspacio(id);
  }
}
