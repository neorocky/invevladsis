import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Auto } from '../entity/auto.entity';
import { RegisterAutoDto } from '../../dto/register-auto.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { paginateResponse } from 'src/common/helper/pagination.helper';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class AutoService {
  constructor(
    @InjectRepository(Auto) private autoRepository: Repository<Auto>,
    private readonly authService: AuthService,
  ) {}
  public async createAuto(registerAuto: RegisterAutoDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const autoData = { ...registerAuto, creationUser };
      const auto = this.autoRepository.create(autoData);
      return await this.autoRepository.save(auto);
    } catch {
      throw new HttpException(
        'Error al registrar la autorizacion',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async getAutoById(id: number) {
    const foundAuto = await this.autoRepository.findOne({
      where: { id },
    });

    if (!foundAuto) {
      throw new Error('Auto no encontrado');
    }

    return foundAuto;
  }

  public async updateAuto(id: number, updateAuto: RegisterAutoDto) {
    const updatedAuto = await this.autoRepository.update(id, updateAuto);
    if (updatedAuto.affected === 0) {
      throw new Error('Auto no encontrado');
    }
    return { message: 'Auto Actualizado', data: this.getAutoById(id) };
  }

  public async deleteAuto(id: number) {
    const deletedAuto = await this.autoRepository.delete(id);
    if (deletedAuto.affected === 0) {
      throw new Error('Auto no encontrado');
    }
    return { message: 'Auto Eliminado' };
  }
  public async getAutoByCorrelativo(query: PaginationQueryDto) {
    const { page, take, search } = query;
    const skip = (page - 1) * take;
    const findResult = await this.autoRepository.findAndCount({
      where: { correlativo: ILike(`%${search}%`) },
      order: { correlativo: 'DESC' },
      skip: skip,
      take: take,
    });
    return paginateResponse<Auto>(findResult, page, take);
  }
}
