import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Grupo } from '../entity/grupo.entity';
import { Repository } from 'typeorm';
import { RegisterGrupoDto } from '../dto/create-grupo.dto';

@Injectable()
export class GrupoService {
  constructor(
    @InjectRepository(Grupo) private grupoRepository: Repository<Grupo>,
  ) {}

  public async createGrupo(registerGrupo: RegisterGrupoDto) {
    try {
      const grupo = this.grupoRepository.create(registerGrupo);
      /* INSERT INTO users("fullName", "phone", "email", "password", "roleId", "hireDate") VALUES(?, ?, ?, ?, ? , ?); */
      return await this.grupoRepository.save(grupo);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (exception) {
      throw new HttpException('duplicated value', HttpStatus.BAD_REQUEST);
    }
  }
}
