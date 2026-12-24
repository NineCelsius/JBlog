/** @file album.controller.ts @description 相册公开读取与认证管理路由分离 */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common'
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard'
import { DynamicAccessGuard } from '../dynamic-access/dynamic-access.guard'
import { PrivacyScope } from '../dynamic-access/privacy-scope.decorator'
import { AlbumService } from './album.service'
import {
  AdminAlbumQuery,
  AlbumQuery,
  AlbumRevisionDto,
  AppendAlbumPhotosDto,
  SaveAlbumDto,
  SaveAlbumPhotoDto,
} from './album.dto'

@Controller('albums')
@UseGuards(DynamicAccessGuard)
@PrivacyScope('albums')
export class AlbumController {
  constructor(private readonly albums: AlbumService) {}
  @Get() list(@Query() query: AlbumQuery) {
    return this.albums.list(query)
  }
  @Get(':id') detail(@Param('id', ParseIntPipe) id: number) {
    return this.albums.detail(id)
  }
}

@Controller('admin/albums')
@UseGuards(AdminAuthGuard)
export class AdminAlbumController {
  constructor(private readonly albums: AlbumService) {}
  @Get() list(@Query() query: AdminAlbumQuery) {
    return this.albums.list(query, true)
  }
  @Get(':id') detail(@Param('id', ParseIntPipe) id: number) {
    return this.albums.detail(id, true)
  }
  @Post() create(@Body() body: SaveAlbumDto) {
    return this.albums.save(null, body)
  }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: SaveAlbumDto) {
    return this.albums.save(id, body)
  }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number, @Query() query: AlbumRevisionDto) {
    return this.albums.remove(id, query.revision)
  }
  @Post(':id/photos') appendPhotos(@Param('id', ParseIntPipe) id: number, @Body() body: AppendAlbumPhotosDto) {
    return this.albums.appendPhotos(id, body)
  }
  @Post(':id/photos/new') createPhoto(@Param('id', ParseIntPipe) id: number, @Body() body: SaveAlbumPhotoDto) {
    return this.albums.savePhoto(id, null, body)
  }
  @Patch(':id/photos/:photoId') updatePhoto(
    @Param('id', ParseIntPipe) id: number,
    @Param('photoId', ParseIntPipe) photoId: number,
    @Body() body: SaveAlbumPhotoDto,
  ) {
    return this.albums.savePhoto(id, photoId, body)
  }
  @Delete(':id/photos/:photoId') removePhoto(
    @Param('id', ParseIntPipe) id: number,
    @Param('photoId', ParseIntPipe) photoId: number,
    @Query() query: AlbumRevisionDto,
  ) {
    return this.albums.removePhoto(id, photoId, query.revision)
  }
}
