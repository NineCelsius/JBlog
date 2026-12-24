/**
 * @file privacy-scope.decorator.ts
 * @description 标记公开接口所属的站内栏目，供隐私访问守卫判断该栏目是否被选中保护。
 */
import { SetMetadata } from '@nestjs/common'
import type { PrivacyScope } from './privacy-scopes'

export const PRIVACY_SCOPE_METADATA = 'privacy-scope'

export function PrivacyScope(scope: PrivacyScope): MethodDecorator & ClassDecorator {
  return SetMetadata(PRIVACY_SCOPE_METADATA, scope)
}
