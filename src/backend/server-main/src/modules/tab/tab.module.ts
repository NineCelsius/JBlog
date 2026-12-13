/**
 * @file tab.module.ts
 * @description 标签页书签模块：公开读取与管理员写入共用同一服务
 * @author TixXin
 * @since 2026-12-13
 */
import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module'
import { AdminTabController, TabController } from './tab.controller'
import { TabService } from './tab.service'

@Module({
  imports: [AuthModule],
  controllers: [TabController, AdminTabController],
  providers: [TabService],
})
export class TabModule {}
