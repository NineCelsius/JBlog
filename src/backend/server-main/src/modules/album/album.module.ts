/** @file album.module.ts @description 相册业务模块 */
import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module'
import { DynamicAccessModule } from '../dynamic-access/dynamic-access.module'
import { AlbumController, AdminAlbumController } from './album.controller'
import { AlbumService } from './album.service'
@Module({
  imports: [AuthModule, DynamicAccessModule],
  controllers: [AlbumController, AdminAlbumController],
  providers: [AlbumService],
})
export class AlbumModule {}
