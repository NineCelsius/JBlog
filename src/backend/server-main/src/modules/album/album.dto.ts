/** @file album.dto.ts @description 相册与相册照片的请求边界；媒体与外部地址二选一，公开时间不接受客户端伪造 */
import { Transform, Type } from 'class-transformer'
import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsObject,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator'
import { ALBUM_STATUSES } from '../../entities/album.entity'
import type { AlbumStatus } from '../../entities/album.entity'
import { ALBUM_PHOTO_STATUSES } from '../../entities/album-photo.entity'
import type { AlbumPhotoStatus } from '../../entities/album-photo.entity'
import { MaxUtf16Length } from '../../common/validators/max-utf16-length'
import { numberFromString } from '../../common/transforms/number-from-string'

const provided = (_object: unknown, value: unknown) => value !== undefined
const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

export class AlbumQuery {
  @Type(() => Number) @IsInt() @Min(1) @Max(10000) page: number = 1
  @Type(() => Number) @IsInt() @Min(1) @Max(48) pageSize: number = 12
  @ValidateIf(provided) @IsString() @MaxLength(200) @Transform(trim) q?: string
}

export class AdminAlbumQuery extends AlbumQuery {
  @ValidateIf(provided) @IsIn(['all', ...ALBUM_STATUSES]) status?: 'all' | AlbumStatus
}

export class SaveAlbumDto {
  @ValidateIf(provided) @IsUUID('4') requestId?: string
  @ValidateIf(provided) @IsInt() @Min(0) revision?: number
  @ValidateIf((_object, value) => value !== undefined && value !== null) @IsUUID('4') coverMediaId?: string | null
  @ValidateIf(provided) @IsString() @MinLength(1) @MaxUtf16Length(160) @Transform(trim) title?: string
  @ValidateIf(provided) @IsString() @MaxUtf16Length(5000) @Transform(trim) description?: string
  @ValidateIf(provided) @IsIn(ALBUM_STATUSES) status?: AlbumStatus
  @ValidateIf(provided) @IsInt() @Min(-1000000) @Max(1000000) sortOrder?: number
}

export class AlbumRevisionDto {
  @Transform(numberFromString) @IsInt() @Min(0) revision!: number
}

export class SaveAlbumPhotoDto {
  @ValidateIf(provided) @IsUUID('4') requestId?: string
  @ValidateIf(provided) @IsInt() @Min(0) revision?: number
  @ValidateIf((_object, value) => value !== undefined && value !== null) @IsUUID('4') mediaId?: string | null
  @ValidateIf((_object, value) => value !== undefined && value !== null)
  @IsString()
  @MaxUtf16Length(2048)
  externalUrl?: string | null
  @ValidateIf(provided) @IsString() @MaxUtf16Length(500) @Transform(trim) caption?: string
  @ValidateIf((_object, value) => value !== undefined && value !== null)
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  takenOn?: string | null
  @ValidateIf(provided) @IsString() @MaxUtf16Length(160) @Transform(trim) location?: string
  @ValidateIf(provided) @IsString() @MaxUtf16Length(160) @Transform(trim) device?: string
  @ValidateIf(provided) @IsIn(ALBUM_PHOTO_STATUSES) status?: AlbumPhotoStatus
  @ValidateIf(provided) @IsInt() @Min(-1000000) @Max(1000000) sortOrder?: number
}

/** 批量追加照片：一次请求只提交受管媒体编号或外部地址，顺序按数组下标落库 */
export class AppendAlbumPhotosDto {
  @ValidateIf(provided) @IsUUID('4') requestId?: string
  @IsArray()
  @ArrayMaxSize(48)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => SaveAlbumPhotoDto)
  photos!: SaveAlbumPhotoDto[]
}
