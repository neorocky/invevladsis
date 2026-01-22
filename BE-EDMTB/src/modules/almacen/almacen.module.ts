import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MaterialService } from './service/material.service';
import { MaterialController } from './controller/material.controller';
import { Material } from './entities/material.entity';

import { ProveedorService } from './service/proveedor.service';
import { ProveedorController } from './controller/proveedor.controller';
import { Proveedor } from './entities/proveedor.entity';

import { UnidadMedidaService } from './service/unidadMedida.service';
import { UnidadMedidaController } from './controller/unidadMedida.controller';
import { UnidadMedida } from './entities/unidadMedida.entity';

import { CodigoController } from './controller/codigo.controller';
import { CodigoService } from './service/codigo.service';
import { CodigoPartida } from './entities/codigoPartida.entity';
import { CodigoClase } from './entities/codigoClase.entity';

import { IngresoService } from './service/ingreso.service';
import { IngresoController } from './controller/ingreso.controller';
import { Ingreso } from './entities/ingreso.entity';
import { OpcionIngreso } from './entities/opcion.entity';
import { SubOpcionIngreso } from './entities/subopcion.entity';
import { UnidadAdministrativa } from './entities/unidadAdministrativa.entity';
import { DetalleIngreso } from './entities/detalleIngreso.entity';

import { Salida } from './entities/salida.entity';
import { SalidaController } from './controller/salida.controller';
import { SalidaService } from './service/salida.service';
import { DetalleSalida } from './entities/detalleSalida.entity';


import { AuthService } from '../auth/service/auth.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  controllers: [
    MaterialController, 
    ProveedorController, 
    UnidadMedidaController,
    CodigoController,
    IngresoController,
    SalidaController
  ],
  providers: [
    MaterialService, 
    ProveedorService, 
    UnidadMedidaService,
    CodigoService,
    IngresoService,
    SalidaService,
    AuthService
  ],
  imports: [
    TypeOrmModule.forFeature([Material]),
    TypeOrmModule.forFeature([Proveedor]),
    TypeOrmModule.forFeature([UnidadMedida]),
    TypeOrmModule.forFeature([CodigoPartida]),
    TypeOrmModule.forFeature([CodigoClase]),
    TypeOrmModule.forFeature([Ingreso]),
    TypeOrmModule.forFeature([OpcionIngreso]),
    TypeOrmModule.forFeature([SubOpcionIngreso]),
    TypeOrmModule.forFeature([UnidadAdministrativa]),
    TypeOrmModule.forFeature([DetalleIngreso]),
    TypeOrmModule.forFeature([Salida]),
    TypeOrmModule.forFeature([DetalleSalida]),
    AuthModule
  ],
})
export class AlmacenModule {}
