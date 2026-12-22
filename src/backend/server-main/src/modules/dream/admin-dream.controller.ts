/** @file admin-dream.controller.ts @description 博主忆梦管理与评论审核，权限由服务器认证守卫确定 */
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common'
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard'
import { CurrentAdmin } from '../../common/decorators/current-admin.decorator'
import { VisitorIdHash } from '../../common/decorators/visitor-id.decorator'
import {
  ModerateMomentCommentDto,
  MomentCommentBody,
  MomentPageQuery,
  MomentRevisionDto,
  QueryAdminMomentsDto,
  QueryAdminMomentCommentsDto,
  SaveMomentDto,
} from '../moment/moment.dto'
import { MomentReadService } from '../moment/moment-read.service'
import { MomentWriteService } from '../moment/moment-write.service'
import { MomentInteractionService } from '../moment/moment-interaction.service'
import { MomentFieldSuggestionsService } from '../moment/moment-field-suggestions.service'

@Controller('admin/dreams')
@UseGuards(AdminAuthGuard)
export class AdminDreamController {
  constructor(
    private readonly read: MomentReadService,
    private readonly write: MomentWriteService,
    private readonly interactions: MomentInteractionService,
    private readonly suggestions: MomentFieldSuggestionsService,
  ) {}
  @Get()
  list(@Query() query: QueryAdminMomentsDto, @VisitorIdHash({ optional: true }) visitor: string) {
    return this.read.list(query, visitor, true, 'dream')
  }
  @Get('comments')
  allComments(@Query() query: QueryAdminMomentCommentsDto) {
    return this.read.adminComments(query, 'dream')
  }
  @Get('suggestions')
  fieldSuggestions() {
    return this.suggestions.list('dream')
  }
  @Get(':id')
  detail(@Param('id') id: string) {
    return this.read.detail(id, '', true, 'dream')
  }
  @Get('submissions/:requestId')
  submission(@Param('requestId', new ParseUUIDPipe({ version: '4' })) requestId: string) {
    return this.read.submission(requestId, 'dream')
  }
  @Post()
  create(@Body() body: SaveMomentDto) {
    return this.write.save(null, body, 'dream')
  }
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: SaveMomentDto) {
    return this.write.save(id, body, 'dream')
  }
  @Delete(':id')
  remove(@Param('id') id: string, @Query() query: MomentRevisionDto) {
    return this.write.remove(id, query.revision, 'dream')
  }
  @Get(':id/comments')
  comments(@Param('id') id: string, @Query() query: MomentPageQuery) {
    return this.read.comments(id, query, { admin: true, kind: 'dream' })
  }
  @Get(':id/comments/:commentId/location')
  commentLocation(@Param('id') id: string, @Param('commentId') commentId: string) {
    return this.read.commentLocation(id, commentId, 'dream')
  }
  @Post(':id/comments')
  comment(@Param('id') id: string, @Body() body: MomentCommentBody, @CurrentAdmin() admin: { id: string }) {
    return this.interactions.comment(id, body, '', { adminId: admin.id, kind: 'dream' })
  }
  @Patch(':id/comments/:commentId')
  moderate(@Param('id') id: string, @Param('commentId') commentId: string, @Body() body: ModerateMomentCommentDto) {
    return this.interactions.moderate(
      id,
      commentId,
      { status: body.status, expectedStatus: body.expectedStatus },
      'dream',
    )
  }
  @Delete(':id/comments/:commentId')
  removeComment(@Param('id') id: string, @Param('commentId') commentId: string) {
    return this.interactions.removeComment(id, commentId, 'dream')
  }
}
