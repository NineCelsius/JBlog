/**
 * @file dynamic-access.module.ts
 * @description 隐私内容访问密码模块；供朋友圈、忆梦、相册和后台账号安全页共同使用。
 */
import { Module } from '@nestjs/common'
import { MikroOrmModule } from '@mikro-orm/nestjs'
import { SitePrivacy } from '../../entities/site-privacy.entity'
import { DynamicAccessController } from './dynamic-access.controller'
import { DynamicAccessGuard } from './dynamic-access.guard'
import { DynamicAccessService } from './dynamic-access.service'

@Module({
  imports: [MikroOrmModule.forFeature([SitePrivacy])],
  controllers: [DynamicAccessController],
  providers: [DynamicAccessService, DynamicAccessGuard],
  exports: [DynamicAccessService, DynamicAccessGuard],
})
export class DynamicAccessModule {}
