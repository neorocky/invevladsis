import {
  Controller,
  Get,
  Post,
  UseGuards,
  Body,
  HttpCode,
  HttpStatus,
  Param,
  Put,
  Query,
  Delete,
} from '@nestjs/common';
import { RegisterAutoDto } from '../../dto/register-auto.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { RegisterAutoExample, UpdateAutoExample } from '../../api/Auto.api';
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
import { AutoService } from '../service/auto.service';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Auto')
@Controller('auto')
export class AutoController {
  constructor(private readonly autoService: AutoService) {}

  @Post('register')
  @ApiOperation({ summary: 'Crea un auto' })
  @ApiBody({
    type: RegisterAutoDto,
    description: 'Datos de la autorizacion a registrar',
    examples: RegisterAutoExample,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Auto creado exitosamente',
    type: RegisterAutoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createAuto: RegisterAutoDto) {
    return this.autoService.createAuto(createAuto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Selecciona un auto por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Auto encontrado',
    type: RegisterAutoDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getAutoById(@Param('id') id: number) {
    return this.autoService.getAutoById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualiza una autorizacion por ID' })
  @ApiBody({
    type: RegisterAutoDto,
    description: 'Datos de la autorizacion actualizar',
    examples: UpdateAutoExample,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updateAuto(
    @Param('id') id: number,
    @Body() updateAuto: RegisterAutoDto,
  ) {
    return this.autoService.updateAuto(id, updateAuto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Obtiene todos los autos en base a un parametro' })
  @ApiQuery({ ...ApiQueryPage })
  @ApiQuery({ ...ApiQueryTake })
  @ApiQuery({ ...ApiQuerySearch })
  public async getAutoByCorrelativo(@Query() query: PaginationQueryDto) {
    return this.autoService.getAutoByCorrelativo(query);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async deleteAuto(@Param('id') id: number) {
    return this.autoService.deleteAuto(id);
  }
}
