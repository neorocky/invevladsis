import {
  Controller,
  HttpStatus,
  Param,
  Get,
  HttpCode,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CatalogoService } from '../service/catalogo.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { HttpExceptionDto } from 'src/common/dto/http-exception.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Catalogo')
@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Selecciona un catálogo por ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Catálogo encontrado',
    type: HttpExceptionDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  public async getCatalogoByCodigo(@Param('id') id: string) {
    return this.catalogoService.getCatalogoByCodigo(id);
  }
}
