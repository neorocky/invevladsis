import { Controller, Post, Body } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PlanillaService } from '../service/planilla.service';
import { AuthGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';
import { RegisterPlanillaAlquilerDto } from '../../dto/register-planilla-alq.dto';
import { RegisterPlanillaSsbbDto } from '../../dto/register-planilla-ssbb.dto';
import { SelectPlanillaDto } from '../../dto/select-planilla.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Planilla')
@Controller('planilla')
export class PlanillaController {
  constructor(private readonly planillaService: PlanillaService) {}

  @Post('/alquiler')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Crear planilla de alquiler' })
  @ApiResponse({ status: 201, description: 'Planilla de alquiler creada' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async createAlq(
    @Body() registerPlanillaAlquilerDto: RegisterPlanillaAlquilerDto,
  ) {
    return this.planillaService.createPlanillaAlquiler(
      registerPlanillaAlquilerDto,
    );
  }

  @Post('/agua')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Crear planilla de alquiler' })
  @ApiResponse({ status: 201, description: 'Planilla de agua creada' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async createAgua(
    @Body() registerPlanillaSsbbDto: RegisterPlanillaSsbbDto,
  ) {
    return this.planillaService.createPlanillaAgua(registerPlanillaSsbbDto);
  }

  @Post('/luz')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Crear planilla de alquiler' })
  @ApiResponse({ status: 201, description: 'Planilla de luz creada' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async createLuz(
    @Body() registerPlanillaSsbbDto: RegisterPlanillaSsbbDto,
  ) {
    return this.planillaService.createPlanillaLuz(registerPlanillaSsbbDto);
  }

  @Post('')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Selecciona el tipo de planilla a procesar' })
  @ApiResponse({ status: 201, description: 'Planilla seleccionada procesada' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  public async selectPlanilla(@Body() selectPlanillaDto: SelectPlanillaDto) {
    return this.planillaService.selectPlanilla(selectPlanillaDto);
  }
}
