/** @file moment.module.ts @description 朋友圈独立业务装配，复用全局认证、审计与媒体事务 */
import { Module } from '@nestjs/common'
import { MikroOrmModule } from '@mikro-orm/nestjs'
import { Moment } from '../../entities/moment.entity'
import { MomentComment } from '../../entities/moment-comment.entity'
import { MomentLike } from '../../entities/moment-like.entity'
import { MomentController } from './moment.controller'
import { AdminMomentController } from './admin-moment.controller'
import { MomentReadService } from './moment-read.service'
import { MomentWriteService } from './moment-write.service'
import { MomentInteractionService } from './moment-interaction.service'
import { MomentFieldSuggestionsService } from './moment-field-suggestions.service'
import { DynamicAccessModule } from '../dynamic-access/dynamic-access.module'

@Module({
  imports: [MikroOrmModule.forFeature([Moment, MomentComment, MomentLike]), DynamicAccessModule],
  controllers: [MomentController, AdminMomentController],
  providers: [MomentReadService, MomentWriteService, MomentInteractionService, MomentFieldSuggestionsService],
  exports: [MomentReadService, MomentWriteService, MomentInteractionService, MomentFieldSuggestionsService],
})
export class MomentModule {}
