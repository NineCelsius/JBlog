<!-- @file new.vue @description 新建相册，照片在保存相册后到详情页添加 -->
<template>
  <section class="admin-album-editor">
    <AdminPageHeader :title="$t('admin-media.albumEditor.createTitle')" :intro="$t('admin-media.albumEditor.intro')">
      <template #actions>
        <NuxtLink class="admin-btn admin-btn--ghost" to="/admin/albums">{{ $t('admin-media.albumEditor.back') }}</NuxtLink>
      </template>
    </AdminPageHeader>
    <p v-if="notice" class="admin-album-editor__notice" role="status">{{ notice }}</p>
    <p v-if="error" class="admin-album-editor__error" role="alert">{{ error }}</p>
    <ClientOnly>
      <AdminAlbumForm v-model="form" :disabled="saving || !isLoggedIn" @save="save" />
    </ClientOnly>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({ title: () => t('admin-media.albumEditor.createTitle'), robots: 'noindex, nofollow' })
const { form, saving, error, notice, save, isLoggedIn } = useAdminAlbumEditor(null)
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
