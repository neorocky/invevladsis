import { JwtModuleAsyncOptions } from '@nestjs/jwt';
import { ConfigType } from '@nestjs/config';
import envConfig from './env.config';

export const jwtAsyncConfig: JwtModuleAsyncOptions = {
  inject: [envConfig.KEY],
  useFactory: (configService: ConfigType<typeof envConfig>) => {
    return {
      secret: configService.JWT_SECRET,
      signOptions: { expiresIn: configService.JWT_EXPIRATION_TIME }, // Tiempo de expiración del JWT
      // signOptions: { expiresIn: '1h' },
      // expiresIn: '1h',
    };
  },
};
