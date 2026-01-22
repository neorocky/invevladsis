import {
  Controller,
  HttpCode,
  Post,
  UseGuards,
  Body,
  Delete,
  Get,
  HttpStatus,
  Param,
  Put,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

// import { CabpagoService } from '../service/cabpago.service';
// import { RegisterCabPagoDto } from '../../dto/register-cabpago.dto';
// import { BuscaPlanillaDto } from '../../dto/busca-planilla.dto';

@ApiHeader({ name: 'Authorization' })
@ApiBearerAuth('access-token')
@ApiTags('Cabpago')
@Controller('cabpago')
export class DetalleNominaController {
//   constructor(private readonly cabpagoService: CabpagoService) {}
  // Aquí puedes agregar los endpoints para manejar las operaciones CRUD


}
