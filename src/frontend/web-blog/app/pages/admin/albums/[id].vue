<!-- @file [id].vue @description 编辑相册：相册字段、照片增删改与删除相册；版本冲突提示重读 -->
<template>
  <section class="admin-album-editor">
    <AdminPageHeader :title="$t('admin-media.albumEditor.editTitle')" :intro="$t('admin-media.albumEditor.introEdit')">
      <template #actions>
        <NuxtLink class="admin-btn admin-btn--ghost" to="/admin/albums">{{ $t('admin-media.albumEditor.back') }}</NuxtLink>
        <NuxtLink v-if="album" class="admin-btn admin-btn--ghost" :to="`/albums/${album.id}`">{{
          $t('admin-media.albumList.viewPublished')
        }}</NuxtLink>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="saving" @click="reload">
          {{ $t('admin-media.albumEditor.reload') }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="saving || !album" @click="removeAlbum">
          {{ $t('admin-media.albumEditor.deleteAlbum') }}
        </button>
      </template>
    </AdminPageHeader>
    <p v-if="notice" class="admin-album-editor__notice" role="status">{{ notice }}</p>
    <p v-if="error" class="admin-album-editor__error" role="alert">{{ error }}</p>
    <p v-if="dirty" class="admin-album-editor__notice">{{ $t('admin-media.albumEditor.dirtyHint') }}</p>
    <AdminListSkeleton v-if="pending && !album" :rows="3" />
    <ClientOnly>
      <template v-if="isLoggedIn">
        <AdminAlbumForm v-model="form" :disabled="saving" :cover-src="album?.cover ?? null" @save="save" />
        <AdminAlbumPhotoManager
          v-model:photos="photoList"
          :busy="photoBusy"
          @create="addPhoto"
          @create-many="addPhotos"
          @update="updatePhoto"
          @remove="removePhoto"
        />
      </template>
      <p v-else class="admin-album-editor__notice">{{ $t('admin-media.albumEditor.loginRequired') }}</p>
    </ClientOnly>
  </section>
</template>
<script setup lang="ts">
import type { ManagedAlbumPhoto } from '~/features/album/types'

definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({ title: () => t('admin-media.albumEditor.editTitle'), robots: 'noindex, nofollow' })
const route = useRoute()
const editor = useAdminAlbumEditor(Number(route.params.id))
const { form, album, photos, pending, saving, photoBusy, dirty, error, notice, save, reload, removeAlbum, isLoggedIn } =
  editor
const { addPhoto, addPhotos, updatePhoto, removePhoto } = editor
// 照片列表由编辑组合式函数持有，这里转成可写引用交给子组件展示
const photoList = computed<ManagedAlbumPhoto[]>({
  get: () => photos.value,
  set: () => undefined,
})
</script>
<style scoped lang="scss">
.admin-album-editor {
  display: grid;
  gap: 1rem;
}
.admin-album-editor__notice {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.admin-album-editor__error {
  margin: 0;
  color: var(--danger, #dc2626);
  font-size: 0.8125rem;
}
</style>
