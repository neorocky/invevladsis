import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
// import { CabPago } from '../entity/cabpago.entity';
import { Repository } from 'typeorm';
// import { RegisterCabPagoDto } from '../../dto/register-cabpago.dto';
// import { BuscaPlanillaDto } from '../../dto/busca-planilla.dto';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class DetalleNominaService {
  constructor(
    private readonly authService: AuthService,
  ) {}

}
