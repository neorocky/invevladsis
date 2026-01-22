import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Inject, Injectable } from '@nestjs/common';
import envConfig from 'src/config/env.config';
import { ConfigType } from '@nestjs/config';
import { UserService } from '../user/service/user.service';
import { JwtPayload } from '../type/jwt-payload.type';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject(envConfig.KEY) private configService: ConfigType<typeof envConfig>,
    private readonly userService: UserService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.JWT_SECRET || 'secret',
    });
  }

  // valida que el jwt es de un usuario registrado
  async validate(payload: JwtPayload): Promise<any> {
    const { sub } = payload;

    return await this.userService.getUserById(sub);
  }
}
