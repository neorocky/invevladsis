import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CodigoPartida } from '../entities/codigoPartida.entity';
import { CodigoClase } from '../entities/codigoClase.entity';

import { CodigoPartidaDto } from '../dto/codigo.dto';
import { CodigoClaseDto } from '../dto/codigo.dto';


import { EliminarCodigoPartidaDto } from '../dto/codigo.dto';
import { EliminarCodigoClaseDto } from '../dto/codigo.dto';
// import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CodigoService {
  constructor(
    @InjectRepository(CodigoPartida)
    private codigoPartidaRepository: Repository<CodigoPartida>,

    @InjectRepository(CodigoClase)
    private codigoClaseRepository: Repository<CodigoClase>
  ) {}


  public async registrarPartida(CodigoPartidaDto: CodigoPartidaDto) {
    try {
    const existente = await this.codigoPartidaRepository.findOne({
      where: { codigo: CodigoPartidaDto.codigo }
    });

    if (existente) {
      return {
        statusCode: 409,
        message: 'El código de partida ya existe',
        data: [],
      };
    }

    // Si no existe, registrar
    const nuevaPartida = this.codigoPartidaRepository.create(CodigoPartidaDto);
    await this.codigoPartidaRepository.save(nuevaPartida);

      return {
        statusCode: 201,
        message: 'Código partida registrado correctamente',
        data: [],
      };
    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async codigoPartida() {
    const foundProveedor = await this.codigoPartidaRepository.find({
      where: { estado: 1 },
      order: {
        id_codigo_partida: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Empresas no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Código de Partidas obtenidas correctamente',
      data: foundProveedor,
    };
  }

  public async actualizarCodigoPartida(
    id_codigo_partida: number,
    CodigoPartidaDto: CodigoPartidaDto,
  ) {
    const updatedEmpresa = await this.codigoPartidaRepository.update(
      id_codigo_partida,
      CodigoPartidaDto,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Código Partida actualizado correctamente',
    };
  }

  public async eliminarCodigoPartida(EliminarCodigoPartidaDto: EliminarCodigoPartidaDto) {
    const { id_codigo_partida, id_usuario } = EliminarCodigoPartidaDto;
    const proveedor = await this.codigoPartidaRepository.findOne({
      where: { id_codigo_partida },
    });

    if (!proveedor) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    proveedor.estado = 0;
    proveedor.id_usuario = id_usuario;

    await this.codigoPartidaRepository.save(proveedor);
    return {
      statusCode: 201,
      message: 'Proveedor eliminado exitosamente'
    };
  }







  public async registrarClase(CodigoClaseDto: CodigoClaseDto) {
    try {
    const existente = await this.codigoClaseRepository.findOne({
      where: {
        codigo: CodigoClaseDto.codigo,
        id_codigo_partida: CodigoClaseDto.id_codigo_partida
      }
    });

    if (existente) {
      return {
        statusCode: 409,
        message: 'Ya existe una clase con ese código y partida',
        data: [],
      };
    }

    // Si no existe, registrar
    const nuevaClase = this.codigoClaseRepository.create(CodigoClaseDto);
    await this.codigoClaseRepository.save(nuevaClase);
    
      return {
        statusCode: 201,
        message: 'Código partida registrado correctamente',
        data: [],
      };
    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  
async codigoClase() {
  const foundClases = await this.codigoClaseRepository.find({
    where: { estado: 1 },
    relations: ['codigoPartida'], // 👈 Esto incluye el INNER JOIN
    order: {
        id_codigo_clase: 'ASC' // Puedes usar 'DESC' para orden descendente
    }
  });

  if (!foundClases || foundClases.length === 0) {
    throw new HttpException('Códigos de clase no encontrados', HttpStatus.NOT_FOUND);
  }

  return {
    statusCode: 201,
    message: 'Códigos de clase obtenidos correctamente',
    data: foundClases,
  };
}

  public async actualizarCodigoClase(
    id_codigo_clase: number,
    CodigoClaseDto: CodigoClaseDto,
  ) {
    const updatedEmpresa = await this.codigoClaseRepository.update(
      id_codigo_clase,
      CodigoClaseDto,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Código de clase actualizado actualizado correctamente',
    };
  }

  public async eliminarCodigoClase(EliminarCodigoClaseDto: EliminarCodigoClaseDto) {
    const { id_codigo_clase, id_usuario } = EliminarCodigoClaseDto;
    const proveedor = await this.codigoClaseRepository.findOne({
      where: { id_codigo_clase },
    });

    if (!proveedor) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    proveedor.estado = 0;
    proveedor.id_usuario = id_usuario;

    await this.codigoClaseRepository.save(proveedor);
    return {
      statusCode: 201,
      message: 'Proveedor eliminado exitosamente'
    };
  }

  public async codigoClasePartida(
    id_codigo_partida: number,
  ) {

    const foundClases = await this.codigoClaseRepository.find({
      where: { estado: 1, id_codigo_partida: id_codigo_partida },
    });

    return {
      statusCode: 201,
      message: 'Código Clase pertenecienete a Partida encontrados',
      data: foundClases
    };
  }


}
