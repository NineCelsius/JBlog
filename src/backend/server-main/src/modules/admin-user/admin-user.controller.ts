/** @file admin-user.controller.ts @description 管理员账号管理接口：列表、创建、改名/重置密码、删除 */
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common'
import { CurrentAdmin } from '../../common/decorators/current-admin.decorator'
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard'
import { AdminUserQuery, CreateAdminUserDto, UpdateAdminUserDto } from './admin-user.dto'
import { AdminUserService } from './admin-user.service'

@Controller('admin/users')
@UseGuards(AdminAuthGuard)
export class AdminUserController {
  constructor(private readonly users: AdminUserService) {}

  @Get() list(@Query() query: AdminUserQuery, @CurrentAdmin() actor: { id: string }) {
    return this.users.list(query, actor.id)
  }

  @Post() create(@Body() body: CreateAdminUserDto, @CurrentAdmin() actor: { id: string }) {
    return this.users.create(body, actor.id)
  }

  @Patch(':id') update(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() body: UpdateAdminUserDto,
    @CurrentAdmin() actor: { id: string },
  ) {
    return this.users.update(id, body, actor)
  }

  @Delete(':id') remove(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @CurrentAdmin() actor: { id: string },
  ) {
    return this.users.remove(id, actor)
  }
}
