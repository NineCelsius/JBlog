/**
 * @file dynamic-access.dto.ts
 * @description 隐私访问设置的校验输入：密码可留空以只更新栏目，解锁只限制长度。
 */
import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator'
import { ADMIN_PASSWORD_MAX_LENGTH, ADMIN_PASSWORD_MIN_LENGTH } from '../../admin-cli'
import { PRIVACY_SCOPE_KEYS, type PrivacyScope } from './privacy-scopes'

export class SaveDynamicAccessSettingsDto {
  @IsOptional()
  @IsString()
  @MinLength(ADMIN_PASSWORD_MIN_LENGTH)
  @MaxLength(ADMIN_PASSWORD_MAX_LENGTH)
  password?: string

  @IsArray()
  @ArrayUnique()
  @IsIn(PRIVACY_SCOPE_KEYS, { each: true })
  protectedScopes: PrivacyScope[] = []
}

export class UnlockDynamicAccessDto {
  @IsString() @MinLength(1) @MaxLength(ADMIN_PASSWORD_MAX_LENGTH) password!: string
}
