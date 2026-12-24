/**
 * @file dynamic-access.guard.ts
 * @description 隐私内容公开接口守卫：按接口所属栏目判断，未选中保护时直通；
 *   选中后要求博主登录或有效访问 Cookie。
 */
import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import type { Request } from 'express'
import { ErrorCode } from '../../common/constants/error-codes'
import { BusinessException } from '../../common/exceptions/business.exception'
import { msg } from '../../common/i18n'
import { DynamicAccessService } from './dynamic-access.service'
import { PRIVACY_SCOPE_METADATA } from './privacy-scope.decorator'
import type { PrivacyScope } from './privacy-scopes'

@Injectable()
export class DynamicAccessGuard implements CanActivate {
  constructor(
    private readonly access: DynamicAccessService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>()
    const scope = this.reflector.getAllAndOverride<PrivacyScope>(PRIVACY_SCOPE_METADATA, [
      context.getHandler(),
      context.getClass(),
    ])
    if (await this.access.isAllowed(request, scope)) return true
    throw new BusinessException(
      ErrorCode.Unauthorized,
      msg('moment.accessPasswordRequired'),
      HttpStatus.UNAUTHORIZED,
    )
  }
}
