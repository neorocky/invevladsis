import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Auto } from 'src/modules/plataforma/auto/entity/auto.entity';
import { Espacio } from 'src/modules/plataforma/espacio/entity/espacio.entity';
import { CabPago } from '../../cabpago/entity/cabpago.entity';
import { DetPago } from '../../detpago/entity/detpago.entity';
import { Repository } from 'typeorm';
import { RegisterPlanillaAlquilerDto } from '../../dto/register-planilla-alq.dto';
import { RegisterPlanillaSsbbDto } from '../../dto/register-planilla-ssbb.dto';
import { SelectPlanillaDto } from '../../dto/select-planilla.dto';

@Injectable()
export class PlanillaService {
  constructor(
    @InjectRepository(Auto) private autoRepository: Repository<Auto>,
    @InjectRepository(Espacio) private espacioRepository: Repository<Espacio>,
    @InjectRepository(CabPago) private cabPagoRepository: Repository<CabPago>,
    @InjectRepository(DetPago) private detPagoRepository: Repository<DetPago>,
  ) {}

  public selectPlanilla(selectPlanillaDto: SelectPlanillaDto) {
    try {
      const {
        tipoPlanilla,
        periodo,
        fechaLim,
        montoBs,
        fechaUfv,
        tcUfv,
        usuario,
      } = selectPlanillaDto;

      if (tipoPlanilla === 'AM') {
        return this.createPlanillaAlquiler({
          periodo,
          usuario,
          fechaLim,
          fechaUfv,
          tcUfv,
        });
      } else if (tipoPlanilla === 'PA') {
        return this.createPlanillaAgua({
          periodo,
          usuario,
          fechaLim,
          montoBs,
        });
      } else if (tipoPlanilla === 'PL') {
        return this.createPlanillaLuz({
          periodo,
          usuario,
          fechaLim,
          montoBs,
        });
      } else {
        throw new HttpException(
          'Tipo de planilla no reconocido',
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch {
      throw new HttpException(
        'Error al seleccionar el tipo de planilla',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async createPlanillaAlquiler(
    registerPlanillaAlquilerDto: RegisterPlanillaAlquilerDto,
  ) {
    try {
      const { periodo, usuario, fechaLim, fechaUfv, tcUfv } =
        registerPlanillaAlquilerDto;

      //creamos la cabecera del pago
      const newCabPago = this.cabPagoRepository.create({
        tipoproceso: 'AM',
        fechagen: new Date(),
        fechalim: fechaLim,
        periodo: periodo,
        creationUser: usuario,
      });
      // Guardamos la cabecera del pago
      const savedCabPago = await this.cabPagoRepository.save(newCabPago);
      const idpago = savedCabPago.id;

      const planilla = await this.autoRepository.find({
        where: { estado: 'A' },
      });

      for (let i = 0; i < planilla.length; i++) {
        // creamos el detalle del pago
        const newDetPago = this.detPagoRepository.create({
          idCabpago: idpago,
          idAuto: planilla[i].id,
          idEmp: planilla[i].idEmpresa,
          montoBs: planilla[i].montoUFV * tcUfv,
          montoUfv: planilla[i].montoUFV,
          descuentoBs: 0,
          fechaUfv: fechaUfv,
          creationUser: usuario,
        });

        await this.detPagoRepository.save(newDetPago);
      }
      return savedCabPago;
    } catch {
      throw new HttpException(
        'Error al generar la planilla de alquiler mensual',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async createPlanillaAgua(
    registerPlanillaSsbbDto: RegisterPlanillaSsbbDto,
  ) {
    try {
      const { periodo, usuario, fechaLim, montoBs } = registerPlanillaSsbbDto;

      //creamos la cabecera del pago
      const newCabPago = this.cabPagoRepository.create({
        tipoproceso: 'PA',
        fechagen: new Date(),
        fechalim: fechaLim,
        periodo: periodo,
        creationUser: usuario,
      });
      // Guardamos la cabecera del pago
      const savedCabPago = await this.cabPagoRepository.save(newCabPago);
      const idpago = savedCabPago.id;

      const planilla = await this.autoRepository.find({
        where: { estado: 'A' },
      });

      const cantidadEspacios = planilla.length;

      const montoPorEspacio = montoBs / cantidadEspacios;

      for (let i = 0; i < planilla.length; i++) {
        // creamos el detalle del pago
        const newDetPago = this.detPagoRepository.create({
          idCabpago: idpago,
          idAuto: planilla[i].id,
          idEmp: planilla[i].idEmpresa,
          montoBs: montoPorEspacio,
          montoUfv: 0,
          descuentoBs: 0,
          fechaUfv: '1800-01-01', // Fecha ficticia para agua
          creationUser: usuario,
        });

        await this.detPagoRepository.save(newDetPago);
      }
      return savedCabPago;
    } catch {
      throw new HttpException(
        'Error al generar la planilla de pago de agua mensual',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public async createPlanillaLuz(
    registerPlanillaSsbbDto: RegisterPlanillaSsbbDto,
  ) {
    const { periodo, usuario, fechaLim, montoBs } = registerPlanillaSsbbDto;
    try {
      // calculamos el total de metros cuadrados de los autos que no tienen medidor de luz
      const autos = await this.autoRepository.find({
        where: { estado: 'A' },
      });

      let totalMetros = 0;

      for (let i = 0; i < autos.length; i++) {
        // revisamos si el auto tiene un espacio asociado y si ese espacio no tiene medidor de luz
        const espacio = await this.espacioRepository.findOne({
          where: { id: autos[i].idEspacio },
        });

        if (
          espacio &&
          (espacio.medidorLuz === null || espacio.medidorLuz === 'N')
        ) {
          totalMetros = totalMetros + espacio.metrosCuadrados;
        }
      }

      const montoPorMetro = montoBs / totalMetros;

      //creamos la cabecera del pago
      const newCabPago = this.cabPagoRepository.create({
        tipoproceso: 'PL',
        fechagen: new Date(),
        fechalim: fechaLim,
        periodo: periodo,
        creationUser: usuario,
      });
      // Guardamos la cabecera del pago
      const savedCabPago = await this.cabPagoRepository.save(newCabPago);
      const idpago = savedCabPago.id;

      const autosfin = await this.autoRepository.find({
        where: { estado: 'A' },
      });

      for (let i = 0; i < autosfin.length; i++) {
        const espaciosfin = await this.espacioRepository.find({
          where: { id: autosfin[i].idEspacio },
        });

        if (
          espaciosfin[0].medidorLuz === null ||
          espaciosfin[0].medidorLuz === 'N'
        ) {
          // creamos el detalle del pago
          const newDetPago = this.detPagoRepository.create({
            idCabpago: idpago,
            idAuto: autosfin[i].id,
            idEmp: autosfin[i].idEmpresa,
            montoBs: espaciosfin[0].metrosCuadrados * montoPorMetro,
            montoUfv: 0,
            descuentoBs: 0,
            fechaUfv: '1800-01-01', // Fecha ficticia para luz
            creationUser: usuario,
          });

          await this.detPagoRepository.save(newDetPago);
        }
      }
      return savedCabPago;
    } catch {
      throw new HttpException(
        'Error al generar la planilla de pago de agua mensual',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
