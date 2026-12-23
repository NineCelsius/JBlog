/** @file useAlbumBookPages.ts @description 相簿页面映射：把当前翻页状态换算成左右页、翻面页与页码文案 */
import type { MaybeRefOrGetter } from 'vue'
import type { AlbumPhotoItem } from '~/features/album/types'
import type { useAlbumBookNavigation } from './useAlbumBookNavigation'

type Navigation = ReturnType<typeof useAlbumBookNavigation>

export function useAlbumBookPages(photos: MaybeRefOrGetter<AlbumPhotoItem[]>, nav: Navigation) {
  const { t } = useI18n()
  const list = computed(() => toValue(photos))

  function wrap(index: number) {
    const count = nav.total.value
    return count ? ((index % count) + count) % count : 0
  }
  function photoAt(index: number) {
    return list.value[wrap(index)]
  }
  function captionFor(index: number) {
    const photo = photoAt(index)
    if (!photo) return ''
    return photo.caption || (photo.takenOn ? formatDate(photo.takenOn) : '')
  }
  function numberFor(index: number) {
    return t('misc.album.detail.bookPage', {
      current: wrap(index) + 1,
      total: Math.max(1, nav.total.value),
    })
  }

  const leftIndex = computed(() => {
    if (!nav.flipping.value) return nav.current.value - 1
    return nav.direction.value === 1 ? nav.from.value - 1 : nav.to.value - 1
  })
  const rightIndex = computed(() => {
    if (!nav.flipping.value) return nav.current.value
    return nav.direction.value === 1 ? nav.to.value : nav.from.value
  })
  const frontIndex = computed(() => (nav.direction.value === 1 ? nav.from.value : nav.to.value))
  const backIndex = computed(() => (nav.direction.value === 1 ? nav.to.value - 1 : nav.from.value - 1))

  return {
    leftIndex,
    leftPhoto: computed(() => photoAt(leftIndex.value)),
    rightIndex,
    rightPhoto: computed(() => photoAt(rightIndex.value)),
    frontIndex,
    frontPhoto: computed(() => photoAt(frontIndex.value)),
    backIndex,
    backPhoto: computed(() => photoAt(backIndex.value)),
    currentPhoto: computed(() => photoAt(nav.current.value)),
    captionFor,
    numberFor,
  }
}
