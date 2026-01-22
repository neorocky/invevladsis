import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UnidadMedida } from '../entities/unidadMedida.entity';

import { UnidadMedidaDto } from '../dto/unidadMedida.dto';
import { EliminarUnidadMedidaDto } from '../dto/unidadMedida.dto';

// import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UnidadMedidaService {
  constructor(
    @InjectRepository(UnidadMedida)
    private unidadMedidaRepository: Repository<UnidadMedida>,
  ) {}

  public async registrarProveedor(UnidadMedidaDto: UnidadMedidaDto) {
    try {
      const empresa = this.unidadMedidaRepository.create(UnidadMedidaDto);

      await this.unidadMedidaRepository.save(empresa);
      return {
        statusCode: 201,
        message: 'Proveedor registrado correctamente',
        data: [],
      };
    } catch {
      throw new HttpException(
        'Error al registrar la empresa',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async unidadesMedidas() {
    const foundProveedor = await this.unidadMedidaRepository.find({
      where: { estado: 1 },
            order: {
        id_unidad_medida: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Empresas no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Unidades de medidas obtenidas correctamente',
      data: foundProveedor,
    };
  }

  public async actualizarUnidadMedida(
    id_unidad_medida: number,
    UnidadMedidaDto: UnidadMedidaDto,
  ) {
    const updatedEmpresa = await this.unidadMedidaRepository.update(
      id_unidad_medida,
      UnidadMedidaDto,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Unidad de medida actualizada correctamente',
    };
  }

  public async eliminarUnidadMedida(EliminarUnidadMedidaDto: EliminarUnidadMedidaDto) {
    const { id_unidad_medida, id_usuario } = EliminarUnidadMedidaDto;
    const proveedor = await this.unidadMedidaRepository.findOne({
      where: { id_unidad_medida },
    });

    if (!proveedor) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    proveedor.estado = 0;
    proveedor.id_usuario = id_usuario;

    await this.unidadMedidaRepository.save(proveedor);
    return {
      statusCode: 201,
      message: 'Proveedor eliminado exitosamente'
    };
  }
}
