/** @file dream.module.ts @description 忆梦独立装配：复用朋友圈的内容结构与互动服务，仅按 kind=dream 读写 */
import { Module } from '@nestjs/common'
import { MomentModule } from '../moment/moment.module'
import { DynamicAccessModule } from '../dynamic-access/dynamic-access.module'
import { DreamController } from './dream.controller'
import { AdminDreamController } from './admin-dream.controller'

@Module({
  imports: [MomentModule, DynamicAccessModule],
  controllers: [DreamController, AdminDreamController],
})
export class DreamModule {}
