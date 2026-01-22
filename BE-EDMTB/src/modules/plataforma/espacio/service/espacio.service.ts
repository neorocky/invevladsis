import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Espacio } from '../entity/espacio.entity';
import { Repository } from 'typeorm';
import { RegisterEspacioDto } from '../../dto/register-espacio.dto';
import { ListaEspacioDto } from '../../dto/lista-espacio.dto';
import { paginateResponse } from 'src/common/helper/pagination.helper';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class EspacioService {
  constructor(
    @InjectRepository(Espacio) private espacioRepository: Repository<Espacio>,
    private readonly authService: AuthService,
  ) {}
  public async createEspacio(registerEspacio: RegisterEspacioDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const espacioData = { ...registerEspacio, creationUser };
      const espacio = this.espacioRepository.create(espacioData);
      return await this.espacioRepository.save(espacio);
    } catch {
      throw new HttpException(
        'Error al registrar el espacio',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async getEspacioById(id: number) {
    const foundEspacio = await this.espacioRepository.findOne({
      where: { id },
    });

    if (!foundEspacio) {
      throw new HttpException('Espacio no encontrado', HttpStatus.NOT_FOUND);
    }

    return foundEspacio;
  }
  public async updateEspacio(id: number, updateEspacio: RegisterEspacioDto) {
    const updatedEspacio = await this.espacioRepository.update(
      id,
      updateEspacio,
    );
    if (updatedEspacio.affected === 0) {
      throw new HttpException('Espacio no encontrado', HttpStatus.NOT_FOUND);
    }
    return { message: 'Espacio Actualizado', data: this.getEspacioById(id) };
  }

  public async getAllEspacios(
    listaEspacioDto: ListaEspacioDto,
    query: PaginationQueryDto,
  ) {
    const { terminal, estado, rubro } = listaEspacioDto;
    const { page, take } = query;
    const skip = (page - 1) * take;
    const findResult = await this.espacioRepository.findAndCount({
      where: [{ terminal, estado, rubro }],
      order: { codigo: 'ASC' },
      skip: skip,
      take: take,
    });

    return paginateResponse(findResult, page, take);
  }

  public async deleteEspacio(id: number) {
    const deletedEspacio = await this.espacioRepository.delete(id);
    if (deletedEspacio.affected === 0) {
      throw new HttpException('Espacio no encontrado', HttpStatus.NOT_FOUND);
    }
    return { message: 'Espacio eliminado' };
  }
}
