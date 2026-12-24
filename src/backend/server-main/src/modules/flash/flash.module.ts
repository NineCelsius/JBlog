/**
 * @file flash.module.ts
 * @description 闪念模块装配
 * @author TixXin
 * @since 2026-07-20
 */

import { MikroOrmModule } from '@mikro-orm/nestjs'
import { Module } from '@nestjs/common'
import { FlashComment } from '../../entities/flash-comment.entity'
import { FlashLike } from '../../entities/flash-like.entity'
import { FlashNote } from '../../entities/flash-note.entity'
import { FlashTypeDefinition } from '../../entities/flash-type-definition.entity'
import { FlashController } from './flash.controller'
import { FlashService } from './flash.service'
import { AdminFlashController } from './admin-flash.controller'
import { AdminFlashService } from './admin-flash.service'
import { AdminFlashCommentService } from './admin-flash-comment.service'
import { FlashTypeService } from './flash-type.service'

@Module({
  imports: [MikroOrmModule.forFeature([FlashNote, FlashComment, FlashLike, FlashTypeDefinition])],
  controllers: [FlashController, AdminFlashController],
  providers: [FlashService, AdminFlashService, AdminFlashCommentService, FlashTypeService],
  exports: [AdminFlashService, FlashService, FlashTypeService],
})
export class FlashModule {}
