/** @file dream.controller.ts @description 忆梦公开入口；与朋友圈共用内容结构，但只读写 kind=dream 的记录 */
import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common'
import { VisitorIdHash } from '../../common/decorators/visitor-id.decorator'
import { validateVisitorSubmission } from '../../common/validation/visitor-submission'
import { DynamicAccessGuard } from '../dynamic-access/dynamic-access.guard'
import { PrivacyScope } from '../dynamic-access/privacy-scope.decorator'
import {
  CreateMomentCommentDto,
  MomentPageQuery,
  QueryMomentsDto,
  SetMomentLikeDto,
  SetMomentReactionDto,
} from '../moment/moment.dto'
import { MomentReadService } from '../moment/moment-read.service'
import { MomentInteractionService } from '../moment/moment-interaction.service'

@Controller('dreams')
@UseGuards(DynamicAccessGuard)
@PrivacyScope('moments')
export class DreamController {
  constructor(
    private readonly read: MomentReadService,
    private readonly interactions: MomentInteractionService,
  ) {}
  @Get()
  list(@Query() query: QueryMomentsDto, @VisitorIdHash({ optional: true }) visitor: string) {
    return this.read.list(query, visitor, false, 'dream')
  }
  @Get('overview')
  overview() {
    return this.read.overview('dream')
  }
  @Get(':id')
  detail(@Param('id') id: string, @VisitorIdHash({ optional: true }) visitor: string) {
    return this.read.detail(id, visitor, false, 'dream')
  }
  @Get(':id/comments')
  comments(
    @Param('id') id: string,
    @Query() query: MomentPageQuery,
    @VisitorIdHash({ optional: true }) visitor: string,
  ) {
    return this.read.comments(id, query, { visitor, kind: 'dream' })
  }
  @Get(':id/navigation')
  navigation(@Param('id') id: string) {
    return this.read.navigation(id, 'dream')
  }
  @Post(':id/comments')
  comment(@Param('id') id: string, @Body() body: CreateMomentCommentDto, @VisitorIdHash() visitor: string) {
    return this.interactions.comment(id, validateVisitorSubmission(body), visitor, { kind: 'dream' })
  }
  @Put(':id/like')
  like(@Param('id') id: string, @Body() body: SetMomentLikeDto, @VisitorIdHash() visitor: string) {
    return this.interactions.setLike(id, visitor, body.liked, 'dream')
  }
  @Put(':id/reactions')
  reaction(@Param('id') id: string, @Body() body: SetMomentReactionDto, @VisitorIdHash() visitor: string) {
    return this.interactions.react(id, visitor, body, 'dream')
  }
}
