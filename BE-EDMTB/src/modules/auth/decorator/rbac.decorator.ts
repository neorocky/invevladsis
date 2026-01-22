import { SetMetadata } from '@nestjs/common';

export const RBAC_KEY = 'rbac';

export const Rbac = (permission: string, action: string) => {
  return SetMetadata(RBAC_KEY, { permission, action });
};
