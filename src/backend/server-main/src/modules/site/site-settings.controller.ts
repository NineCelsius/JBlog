/**
 * @file site-settings.controller.ts
 * @description 公开站点资料与每日一言读取，以及管理员版本化修改；部署配置不属于该接口。
 */
import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common'
import type { Response } from 'express'
import { Type } from 'class-transformer'
import { IsInt, Min } from 'class-validator'
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard'
import { RequestLocale } from '../../common/decorators/request-locale.decorator'
import type { ApiLocale } from '../../common/i18n'
import { SiteSettingsService } from './site-settings.service'
import { SiteQuotesService } from './site-quotes.service'
import { PreviewQuoteApiDto } from './site-quotes'
import { ExpectedSiteRevisionDto, SaveSiteSettingsDto } from './site-settings.dto'
class SiteHistoryQuery {
  @Type(() => Number) @IsInt() @Min(1) page: number = 1
}
@Controller('site')
export class PublicSiteController {
  constructor(
    private readonly settings: SiteSettingsService,
    private readonly quotes: SiteQuotesService,
  ) {}
  @Get() @Header('Cache-Control', 'no-store') async get(@Res({ passthrough: true }) response: Response) {
    response.setHeader('X-Content-Context', (await this.settings.context()).generation)
    return this.settings.get(true)
  }
  /** 当前展示的一条每日一言：来源由博主设置，接口不可用时按本地候选兜底 */
  @Get('quote') @Header('Cache-Control', 'no-store') quote() {
    return this.quotes.current()
  }
}
@Controller('admin/site')
@UseGuards(AdminAuthGuard)
export class AdminSiteController {
  constructor(
    private readonly settings: SiteSettingsService,
    private readonly quotes: SiteQuotesService,
  ) {}
  @Get() get() {
    return this.settings.get()
  }
  @Post('quotes/preview') @HttpCode(200) previewQuotes(@Body() input: PreviewQuoteApiDto) {
    return this.quotes.preview(input.url, input.field ?? '')
  }
  @Patch() save(@Body() input: SaveSiteSettingsDto) {
    return this.settings.save(input)
  }
  @Get('revisions') history(@Query() query: SiteHistoryQuery, @RequestLocale() locale: ApiLocale) {
    return this.settings.history(query.page, locale)
  }
  @Get('revisions/:revision') historical(@Param('revision', ParseIntPipe) revision: number) {
    return this.settings.historical(revision)
  }
  @Post('revisions/:revision/restore') restore(
    @Param('revision', ParseIntPipe) revision: number,
    @Body() input: ExpectedSiteRevisionDto,
  ) {
    return this.settings.restore(revision, input.revision)
  }
}
