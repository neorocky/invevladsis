import { UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from '../guard/user-role.guard';
import { Rbac } from './rbac.decorator';

export function Auth(permission: string, action: string) {
  return applyDecorators(
    Rbac(permission, action),
    UseGuards(AuthGuard(), UserRoleGuard),
  );
}
