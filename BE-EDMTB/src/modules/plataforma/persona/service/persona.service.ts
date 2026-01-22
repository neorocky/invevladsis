import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Persona } from '../entity/persona.entity';
import { ILike, Repository } from 'typeorm';
import { RegisterPersonaDto } from '../../dto/register-persona.dto';
import { paginateResponse } from 'src/common/helper/pagination.helper';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class PersonaService {
  constructor(
    @InjectRepository(Persona) private personaRepository: Repository<Persona>,
    private readonly authService: AuthService,
  ) {}
  public async createPersona(registerPersona: RegisterPersonaDto) {
    try {
      const creationUser = this.authService.getUserFromJwt();
      const personaData = { ...registerPersona, creationUser };
      const persona = this.personaRepository.create(personaData);
      return await this.personaRepository.save(persona);
    } catch {
      throw new HttpException(
        'Error al registrar la persona',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
  public async getPersonaById(id: number) {
    const foundPersona = await this.personaRepository.findOne({
      where: { id },
    });

    if (!foundPersona) {
      throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
    }

    return foundPersona;
  }
  public async updatePersona(id: number, updatePersona: RegisterPersonaDto) {
    const updatedPersona = await this.personaRepository.update(
      id,
      updatePersona,
    );
    if (updatedPersona.affected === 0) {
      throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
    }
    return { message: 'Persona Actualizada', data: this.getPersonaById(id) };
  }
  public async getAllPersonas(query: PaginationQueryDto) {
    const { page, take, search } = query;
    const skip = (page - 1) * take;
    const findResult = await this.personaRepository.findAndCount({
      where: [
        { apellido1: ILike(`%${search}%`) },
        { nroId: ILike(`%${search}%`) },
      ],
      order: { apellido1: 'ASC' },
      skip: skip,
      take: take,
    });
    return paginateResponse(findResult, page, take);
  }
  public async deletePersona(id: number) {
    const deletedPersona = await this.personaRepository.delete(id);
    if (deletedPersona.affected === 0) {
      throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
    }
    return { message: 'Persona eliminada correctamente' };
  }
}
