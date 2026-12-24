/**
 * @file dynamic-access.controller.ts
 * @description 动态页访问状态与密码解锁入口；不经过动态内容守卫。
 */
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common'
import type { Request, Response } from 'express'
import { UnlockDynamicAccessDto } from './dynamic-access.dto'
import { DynamicAccessService } from './dynamic-access.service'

@Controller('dynamic-access')
export class DynamicAccessController {
  constructor(private readonly access: DynamicAccessService) {}

  @Get()
  status(@Req() request: Request) {
    return this.access.getStatus(request)
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  unlock(@Body() body: UnlockDynamicAccessDto, @Res({ passthrough: true }) response: Response) {
    return this.access.unlock(body.password, response)
  }
}
