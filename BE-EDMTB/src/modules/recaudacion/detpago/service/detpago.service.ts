import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DetPago } from '../entity/detpago.entity';
import { Repository } from 'typeorm';
import {
  RegisterDetPagoDto,
  EstadoDetpagoDto,
} from '../../dto/register-detpago.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { paginateResponse } from 'src/common/helper/pagination.helper';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class DetpagoService {
  constructor(
    @InjectRepository(DetPago) private detPagoRepository: Repository<DetPago>,
    private readonly authService: AuthService,
  ) {}

  public async createDetPago(registerDetPago: RegisterDetPagoDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const detPagoData = { ...registerDetPago, creationUser };
      const detPago = this.detPagoRepository.create(detPagoData);
      return await this.detPagoRepository.save(detPago);
    } catch {
      throw new HttpException(
        'Error al registrar el detalle de pago',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
  public async getDetPagoByPlanilla(id: number, query: PaginationQueryDto) {
    const { page, take } = query;
    const skip = (page - 1) * take;
    const foundDetPago = await this.detPagoRepository.findAndCount({
      where: { idCabpago: id },
      order: { id: 'DESC' },
      skip: skip,
      take: take,
    });
    if (!foundDetPago) {
      throw new HttpException(
        'Detalle de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return paginateResponse(foundDetPago, page, take);
  }

  public async getDetPagoById(id: number) {
    const foundDetPago = await this.detPagoRepository.findOne({
      where: { id },
    });
    if (!foundDetPago) {
      throw new HttpException(
        'Detalle de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return foundDetPago;
  }
  public async updateDetPagoEstado(
    id: number,
    updateDetPago: EstadoDetpagoDto,
  ) {
    const updatedDetPago = await this.detPagoRepository.update(
      id,
      updateDetPago,
    );
    if (updatedDetPago.affected === 0) {
      throw new HttpException(
        'Detalle de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return {
      message: 'Detalle de pago Actualizado',
      data: this.getDetPagoById(id),
    };
  }

  public async getDetPagoByEmpresa(id: number, query: PaginationQueryDto) {
    const { page, take } = query;
    const skip = (page - 1) * take;
    const foundDetPago = await this.detPagoRepository.findAndCount({
      where: { idEmp: id },
      order: { id: 'DESC' },
      skip: skip,
      take: take,
    });
    if (!foundDetPago) {
      throw new HttpException(
        'Detalle de pago no encontrado',
        HttpStatus.BAD_REQUEST,
      );
    }
    return paginateResponse(foundDetPago, page, take);
  }
}
