import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Empresa } from '../entity/empresa.entity';
import { ILike, Repository } from 'typeorm';
import { RegisterEmpresaDto } from '../../dto/register-empresa.dto';
import { paginateResponse } from 'src/common/helper/pagination.helper';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class EmpresaService {
  constructor(
    @InjectRepository(Empresa) private empresaRepository: Repository<Empresa>,
    private readonly authService: AuthService,
  ) {}

  public async createEmpresa(registerEmpresa: RegisterEmpresaDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const empresaData = { ...registerEmpresa, creationUser };
      const empresa = this.empresaRepository.create(empresaData);

      return await this.empresaRepository.save(empresa);
    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async getEmpresaById(id: number) {
    const foundEmpresa = await this.empresaRepository.findOne({
      where: { id },
    });

    if (!foundEmpresa) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }

    return foundEmpresa;
  }

  public async updateEmpresa(id: number, updateEmpresa: RegisterEmpresaDto) {
    const updatedEmpresa = await this.empresaRepository.update(
      id,
      updateEmpresa,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return { message: 'Empresa Actualizada', data: this.getEmpresaById(id) };
  }

  public async getAllEmpresas(query: PaginationQueryDto) {
    const { page, take, search } = query;
    const skip = (page - 1) * take;
    const findResult = await this.empresaRepository.findAndCount({
      where: [
        { razonSocial: ILike(`%${search}%`) },
        { nroId: ILike(`%${search}%`) },
      ],
      order: { razonSocial: 'DESC' },
      skip: skip,
      take: take,
    });

    return paginateResponse<Empresa>(findResult, page, take);
  }

  public async deleteEmpresa(id: number) {
    const deleteResult = await this.empresaRepository.delete(id);
    if (deleteResult.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return { message: 'Empresa eliminada exitosamente' };
  }
}
