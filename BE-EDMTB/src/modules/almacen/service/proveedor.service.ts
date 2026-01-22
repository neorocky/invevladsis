import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Proveedor } from '../entities/proveedor.entity';
import { ProveedorDto } from '../dto/proveedor.dto';
import { EliminarProveedorDto } from '../dto/proveedor.dto';
// import { PrismaService } from '../prisma/prisma.service';

import { AuthService } from 'src/modules/auth/service/auth.service';

@Injectable()
export class ProveedorService {
  constructor(
    @InjectRepository(Proveedor)
    private proveedorRepository: Repository<Proveedor>,
    private readonly authService: AuthService,
  ) {}

  public async registrarProveedor(proveedorDto: ProveedorDto) {
    try {
      const id_usuario = this.authService.getUserFromJwt();
      const infoProveedor = { ...proveedorDto, id_usuario };
      const empresa = this.proveedorRepository.create(infoProveedor);
      await this.proveedorRepository.save(empresa);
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

  async proveedores() {
    const foundProveedor = await this.proveedorRepository.find({
      where: { estado: 1 },
      order: {
        id_proveedor: 'ASC' // Puedes usar 'DESC' para orden descendente
      }
    });

    if (!foundProveedor || foundProveedor.length === 0) {
      throw new HttpException('Empresas no encontradas', HttpStatus.NOT_FOUND);
    }

    return {
      statusCode: 201,
      message: 'Proveedores obtenidos correctamente',
      data: foundProveedor,
    };
  }

  public async actualizarProveedor(
    id_proveedor: number,
    proveedorDto: ProveedorDto,
  ) {
    const updatedEmpresa = await this.proveedorRepository.update(
      id_proveedor,
      proveedorDto,
    );
    if (updatedEmpresa.affected === 0) {
      throw new HttpException('Empresa no encontrada', HttpStatus.NOT_FOUND);
    }
    return {
      statusCode: 201,
      message: 'Proveedores actualizado correctamente',
    };
  }

  public async eliminarProveedor(EliminarProveedorDto: EliminarProveedorDto) {
    const { id_proveedor, id_usuario } = EliminarProveedorDto;
    const proveedor = await this.proveedorRepository.findOne({
      where: { id_proveedor },
    });

    if (!proveedor) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.NOT_FOUND);
    }

    proveedor.estado = 0;
    proveedor.id_usuario = id_usuario;

    await this.proveedorRepository.save(proveedor);
    return {
      statusCode: 201,
      message: 'Proveedor eliminado exitosamente'
    };
  }
}
