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
import { EmpresaService } from '../service/empresa.service';
import { RegisterEmpresaDto } from '../../dto/register-empresa.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import {
  RegisterEmpresaExample,
  UpdateEmpresaExample,
} from '../../api/Empresa.api';
import {
  ApiQueryPage,
  ApiQueryTake,
  ApiQuerySearch,
} from 'src/common/api/pagination-query.api';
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

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Empresa')
@Controller('empresa')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) {}

  @Post('register')
  @ApiOperation({ summary: 'Crea una empresa' })
  @ApiBody({
    type: RegisterEmpresaDto,
    description: 'Datos de la empresa a registrar',
    examples: RegisterEmpresaExample,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Empresa creada exitosamente',
    type: RegisterEmpresaDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Bad request',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createEmpresa: RegisterEmpresaDto) {
    return this.empresaService.createEmpresa(createEmpresa);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Selecciona una empresa por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Empresa encontrada',
    type: RegisterEmpresaDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getEmpresaById(@Param('id') id: number) {
    return this.empresaService.getEmpresaById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualiza una empresa por ID' })
  @ApiBody({
    type: RegisterEmpresaDto,
    description: 'Datos de la empresa a actualizar',
    examples: UpdateEmpresaExample,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updateEmpresa(
    @Param('id') id: number,
    @Body() updateEmpresa: RegisterEmpresaDto,
  ) {
    return this.empresaService.updateEmpresa(id, updateEmpresa);
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene una lista de empresas paginado' })
  @ApiQuery({ ...ApiQueryPage })
  @ApiQuery({ ...ApiQueryTake })
  @ApiQuery({ ...ApiQuerySearch })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getAllEmpresas(@Query() query: PaginationQueryDto) {
    return this.empresaService.getAllEmpresas(query);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async deleteEmpresa(@Param('id') id: number) {
    return this.empresaService.deleteEmpresa(id);
  }
}
