import { HttpException, Injectable, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SegPago } from '../entity/segpago.entity';
import { RegisterSegpagoDto } from '../../dto/register-segpago.dto';
import { AuthService } from 'src/modules/auth/service/auth.service'; // Importing AuthService if needed, but not used in this service

@Injectable()
export class SegPagoService {
  constructor(
    @InjectRepository(SegPago) private segPagoRepository: Repository<SegPago>,
    private readonly authService: AuthService,
  ) {}

  public async createSegPago(registerSegPago: RegisterSegpagoDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const segPagoData = { ...registerSegPago, creationUser };

      const segPago = this.segPagoRepository.create(segPagoData);
      return await this.segPagoRepository.save(segPago);
    } catch {
      throw new HttpException(
        'Error al registrar el seguimiento del pago',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async getSegPagoByDetPago(idDetpago: number) {
    const foundSegPago = await this.segPagoRepository.find({
      where: { idDetpago },
      order: { id: 'DESC' },
    });
    if (!foundSegPago || foundSegPago.length === 0) {
      throw new HttpException(
        'Seguimiento de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return foundSegPago;
  }
  public async getSegPagoById(id: number) {
    const foundSegPago = await this.segPagoRepository.findOne({
      where: { id },
    });
    if (!foundSegPago) {
      throw new HttpException(
        'Seguimiento de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return foundSegPago;
  }
}
