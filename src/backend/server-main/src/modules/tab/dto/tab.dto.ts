/**
 * @file tab.dto.ts
 * @description 标签页分类、书签、排序与批量导入的请求体契约
 * @author TixXin
 * @since 2026-12-13
 *
 * 长度上限与前端 features/tab/validation.ts 对齐，服务端不信任浏览器校验；
 * 文本统一 trim，避免「看起来同名」的分类或空名称落库。
 */
import { Transform, Type } from 'class-transformer'
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator'

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

export class CreateTabCategoryDto {
  @Transform(trim)
  @IsString()
  @Length(1, 40)
  name!: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  description?: string
}

export class UpdateTabCategoryDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @Length(1, 40)
  name?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  description?: string

  @IsOptional()
  @IsBoolean()
  collapsed?: boolean

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number
}

export class CreateTabBookmarkDto {
  @Transform(trim)
  @IsString()
  @Length(1, 200)
  name!: string

  @Transform(trim)
  @IsString()
  @MaxLength(2048)
  url!: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  /** 空字符串表示未分类，落库为 NULL */
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(64)
  categoryId?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  description?: string

  @IsOptional()
  @IsBoolean()
  pinned?: boolean
}

export class UpdateTabBookmarkDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @Length(1, 200)
  name?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2048)
  url?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(64)
  categoryId?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  description?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2048)
  faviconUrl?: string

  @IsOptional()
  @IsBoolean()
  faviconFailed?: boolean

  @IsOptional()
  @IsBoolean()
  pinned?: boolean

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number
}

export class TabCategoryOrderDto {
  @IsString()
  @Length(1, 64)
  id!: string

  @IsInt()
  @Min(0)
  sortOrder!: number
}

export class ReorderTabCategoriesDto {
  @IsArray()
  @ArrayMaxSize(1000)
  @ValidateNested({ each: true })
  @Type(() => TabCategoryOrderDto)
  updates!: TabCategoryOrderDto[]
}

export class TabBookmarkOrderDto extends TabCategoryOrderDto {
  @IsString()
  @MaxLength(64)
  categoryId!: string
}

export class ReorderTabBookmarksDto {
  @IsArray()
  @ArrayMaxSize(10000)
  @ValidateNested({ each: true })
  @Type(() => TabBookmarkOrderDto)
  updates!: TabBookmarkOrderDto[]
}

export class ImportTabCategoryDto {
  @Transform(trim)
  @IsString()
  @Length(1, 40)
  name!: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  description?: string
}

export class ImportTabBookmarkDto {
  @Transform(trim)
  @IsString()
  @Length(1, 200)
  name!: string

  @Transform(trim)
  @IsString()
  @MaxLength(2048)
  url!: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  icon?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(32)
  color?: string

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  description?: string

  @Transform(trim)
  @IsString()
  @Length(1, 40)
  categoryName!: string
}

export class ImportTabDto {
  @IsIn(['merge', 'append', 'replace'])
  mode!: 'merge' | 'append' | 'replace'

  @IsArray()
  @ArrayMaxSize(1000)
  @ValidateNested({ each: true })
  @Type(() => ImportTabCategoryDto)
  categories!: ImportTabCategoryDto[]

  @IsArray()
  @ArrayMaxSize(10000)
  @ValidateNested({ each: true })
  @Type(() => ImportTabBookmarkDto)
  bookmarks!: ImportTabBookmarkDto[]
}
