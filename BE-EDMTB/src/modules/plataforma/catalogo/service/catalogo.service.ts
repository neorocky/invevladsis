import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Catalogo } from '../entity/catalogo.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CatalogoService {
  constructor(
    @InjectRepository(Catalogo)
    private catalogoRepository: Repository<Catalogo>,
  ) {}

  public async getCatalogoByCodigo(codigo: string) {
    const foundCatalogo = await this.catalogoRepository.find({
      where: { codigo },
    });

    if (!foundCatalogo) {
      throw new HttpException('Catalogo no encontrado', HttpStatus.NOT_FOUND);
    }

    return foundCatalogo;
  }
}
