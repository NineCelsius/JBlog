/**
 * @file tab.controller.ts
 * @description 标签页书签接口：公开全量读取 + 管理员分类/书签维护、排序与批量导入
 * @author TixXin
 * @since 2026-12-13
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard'
import {
  CreateTabBookmarkDto,
  CreateTabCategoryDto,
  ImportTabDto,
  ReorderTabBookmarksDto,
  ReorderTabCategoriesDto,
  UpdateTabBookmarkDto,
  UpdateTabCategoryDto,
} from './dto/tab.dto'
import { TabService } from './tab.service'

/** 公开读取：访客与博主看到同一份标签页数据 */
@Controller('tabs')
export class TabController {
  constructor(private readonly service: TabService) {}

  @Get()
  list() {
    return this.service.list()
  }
}

@Controller('admin/tabs')
@UseGuards(AdminAuthGuard)
export class AdminTabController {
  constructor(private readonly service: TabService) {}

  @Post('categories')
  createCategory(@Body() dto: CreateTabCategoryDto) {
    return this.service.createCategory(dto)
  }

  @Patch('categories/order')
  reorderCategories(@Body() dto: ReorderTabCategoriesDto) {
    return this.service.reorderCategories(dto)
  }

  @Patch('categories/:id')
  updateCategory(@Param('id') id: string, @Body() dto: UpdateTabCategoryDto) {
    return this.service.updateCategory(id, dto)
  }

  @Delete('categories/:id')
  removeCategory(@Param('id') id: string) {
    return this.service.removeCategory(id)
  }

  @Post('bookmarks')
  createBookmark(@Body() dto: CreateTabBookmarkDto) {
    return this.service.createBookmark(dto)
  }

  @Patch('bookmarks/order')
  reorderBookmarks(@Body() dto: ReorderTabBookmarksDto) {
    return this.service.reorderBookmarks(dto)
  }

  @Patch('bookmarks/:id')
  updateBookmark(@Param('id') id: string, @Body() dto: UpdateTabBookmarkDto) {
    return this.service.updateBookmark(id, dto)
  }

  @Delete('bookmarks/:id')
  removeBookmark(@Param('id') id: string) {
    return this.service.removeBookmark(id)
  }

  /** 批量导入：merge / append / replace，语义与本地仓库一致 */
  @Post('import')
  importBulk(@Body() dto: ImportTabDto) {
    return this.service.importBulk(dto)
  }
}
