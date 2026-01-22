import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { UserService } from '../user/service/user.service';
import { JwtService } from '@nestjs/jwt';
import { Reflector } from '@nestjs/core';
import { RBAC_KEY } from '../decorator/rbac.decorator';
import { Request } from 'express';
import { JwtPayload } from '../type/jwt-payload.type';

@Injectable()
export class UserRoleGuard implements CanActivate {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const RBAC_DATA = this.reflector.get<{
      permission: string;
      action: string;
    }>(RBAC_KEY, context.getHandler());

    if (!RBAC_DATA) {
      throw new HttpException('No data', HttpStatus.UNAUTHORIZED);
    }

    const request = context.switchToHttp().getRequest<Request>();

    const accessToken = request.headers['authorization'] ?? 'bearer token'; // Bearer token
    const decodeJwt = this.jwtService.decode<JwtPayload>(
      accessToken?.split(' ')[1],
    );

    if (!decodeJwt) {
      throw new HttpException('Invalid access token', HttpStatus.UNAUTHORIZED);
    }

    const user = await this.userService.getUserById(decodeJwt.sub);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.UNAUTHORIZED);
    }

    const isAllowed = await this.userService.checkPermission(
      user.id,
      RBAC_DATA.permission,
      RBAC_DATA.action,
    );

    if (isAllowed) {
      return true;
    }

    throw new HttpException(
      'You do not have permission to perform this action',
      HttpStatus.UNAUTHORIZED,
    );
  }
}
