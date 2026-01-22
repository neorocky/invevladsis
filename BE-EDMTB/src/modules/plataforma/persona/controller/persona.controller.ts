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
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiQuery,
} from '@nestjs/swagger';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';
import { PersonaService } from '../service/persona.service';
import { RegisterPersonaDto } from '../../dto/register-persona.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import {
  RegisterPersonaExample,
  UpdatePersonaExample,
} from '../../api/Persona.api';
import {
  ApiQueryPage,
  ApiQueryTake,
  ApiQuerySearch,
} from 'src/common/api/pagination-query.api';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Persona')
@Controller('persona')
export class PersonaController {
  constructor(private readonly personaService: PersonaService) {}
  @Post('register')
  @ApiOperation({ summary: 'Crea una persona' })
  @ApiBody({
    type: RegisterPersonaDto,
    description: 'Datos de la persona a registrar',
    examples: RegisterPersonaExample,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Persona creada exitosamente',
    type: RegisterPersonaDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Bad request',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  public async create(@Body() createPersona: RegisterPersonaDto) {
    return this.personaService.createPersona(createPersona);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Selecciona una persona por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Persona encontrada',
    type: RegisterPersonaDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getPersonaById(@Param('id') id: number) {
    return this.personaService.getPersonaById(id);
  }
  @Get()
  @ApiOperation({ summary: 'Obtiene una lista de personas paginado' })
  @ApiQuery({ ...ApiQueryPage })
  @ApiQuery({ ...ApiQueryTake })
  @ApiQuery({ ...ApiQuerySearch })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista de personas obtenida exitosamente',
    type: RegisterPersonaDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Bad request',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getAllPersonas(@Query() paginationQuery: PaginationQueryDto) {
    return this.personaService.getAllPersonas(paginationQuery);
  }
  @Put(':id')
  @ApiOperation({ summary: 'Actualiza una persona por ID' })
  @ApiBody({
    type: RegisterPersonaDto,
    description: 'Datos de la persona a actualizar',
    examples: UpdatePersonaExample,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Persona actualizada exitosamente',
    type: RegisterPersonaDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async updatePersona(
    @Param('id') id: number,
    @Body() updatePersona: RegisterPersonaDto,
  ) {
    return this.personaService.updatePersona(id, updatePersona);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Elimina una persona por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Persona eliminada exitosamente',
    type: RegisterPersonaDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async deletePersona(@Param('id') id: number) {
    return this.personaService.deletePersona(id);
  }
}
