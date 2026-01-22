import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CabPago } from '../entity/cabpago.entity';
import { Repository } from 'typeorm';
import { RegisterCabPagoDto } from '../../dto/register-cabpago.dto';
import { BuscaPlanillaDto } from '../../dto/busca-planilla.dto';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class CabpagoService {
  constructor(
    @InjectRepository(CabPago) private autoRepository: Repository<CabPago>,
    private readonly authService: AuthService,
  ) {}

  public async createCabPago(registerCabPago: RegisterCabPagoDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const cabPagoData = { ...registerCabPago, creationUser };
      const cabPago = this.autoRepository.create(cabPagoData);
      return await this.autoRepository.save(cabPago);
    } catch {
      throw new HttpException(
        'Error al registrar la planilla de pago',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
  public async getCabPagoById(id: number) {
    const foundCabPago = await this.autoRepository.findOne({
      where: { id },
    });

    if (!foundCabPago) {
      throw new HttpException(
        'Planilla de pago no encontrada',
        HttpStatus.BAD_REQUEST,
      );
    }

    return foundCabPago;
  }
  public async updateCabPago(id: number, updateCabPago: RegisterCabPagoDto) {
    const updatedCabPago = await this.autoRepository.update(id, updateCabPago);
    if (updatedCabPago.affected === 0) {
      throw new HttpException(
        'Planilla de pago no encontrada',
        HttpStatus.BAD_REQUEST,
      );
    }
    return {
      message: 'Planilla de pago Actualizada',
      data: this.getCabPagoById(id),
    };
  }
  public async deleteCabPago(id: number) {
    const deletedCabPago = await this.autoRepository.delete(id);
    if (deletedCabPago.affected === 0) {
      throw new HttpException(
        'Planilla de pago no encontrada',
        HttpStatus.BAD_REQUEST,
      );
    }
    return { message: 'Planilla de pago Eliminada' };
  }
  public async getCabPagoByParam(buscaPlanilla: BuscaPlanillaDto) {
    const { tipoproceso, periodo } = buscaPlanilla;
    if (!tipoproceso || !periodo) {
      throw new HttpException(
        'Debe enviar los parametros de busqueda',
        HttpStatus.BAD_REQUEST,
      );
    }
    const foundCabPago = await this.autoRepository.find({
      where: { tipoproceso, periodo },
    });

    if (foundCabPago.length <= 0) {
      throw new HttpException(
        'No existen planillas para los criterios de busqueda',
        HttpStatus.BAD_REQUEST,
      );
    }

    return foundCabPago;
  }
}
