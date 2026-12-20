/** @file admin-user.dto.ts @description 管理员账号列表与增改输入边界；密码不 trim，长度与登录初始化一致 */
import { Transform, Type } from 'class-transformer'
import { IsInt, IsString, Max, MaxLength, Min, MinLength, ValidateIf } from 'class-validator'
import { ADMIN_PASSWORD_MAX_LENGTH, ADMIN_PASSWORD_MIN_LENGTH } from '../../admin-cli'

const provided = (_object: unknown, value: unknown) => value !== undefined
const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

export class AdminUserQuery {
  @Type(() => Number) @IsInt() @Min(1) @Max(10000) page: number = 1
  @Type(() => Number) @IsInt() @Min(1) @Max(48) pageSize: number = 12
  @ValidateIf(provided) @IsString() @MaxLength(64) @Transform(trim) q?: string
}

export class CreateAdminUserDto {
  @IsString() @MinLength(1) @MaxLength(64) @Transform(trim) username!: string
  @IsString()
  @MinLength(ADMIN_PASSWORD_MIN_LENGTH)
  @MaxLength(ADMIN_PASSWORD_MAX_LENGTH)
  password!: string
}

export class UpdateAdminUserDto {
  @ValidateIf(provided)
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  @Transform(trim)
  username?: string
  @ValidateIf(provided)
  @IsString()
  @MinLength(ADMIN_PASSWORD_MIN_LENGTH)
  @MaxLength(ADMIN_PASSWORD_MAX_LENGTH)
  password?: string
}
