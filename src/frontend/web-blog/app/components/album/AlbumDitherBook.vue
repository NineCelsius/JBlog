<!--
  @file AlbumDitherBook.vue
  @description 相簿视图：借鉴 Amicro dither-book（Apache-2.0）的双页翻书结构，改写为 Vue 与本站主题
-->
<template>
  <section
    class="album-book"
    :class="{ 'album-book--single': total < 2 }"
    role="group"
    :aria-label="$t('misc.album.detail.bookLabel')"
    tabindex="0"
    @keydown.left.prevent="turn(-1)"
    @keydown.right.prevent="turn(1)"
  >
    <div class="album-book__stage">
      <div class="album-book__spread">
        <div
          v-if="total > 1"
          class="album-book__base album-book__base--left"
          :class="{ 'album-book__base--disabled': flipping }"
          role="button"
          tabindex="0"
          :aria-label="$t('misc.album.detail.bookPrevious')"
          @click="turn(-1)"
          @keydown.enter.prevent="turn(-1)"
          @keydown.space.prevent="turn(-1)"
        >
          <AlbumBookPage
            v-if="leftPhoto"
            :photo="leftPhoto"
            :caption="captionFor(leftIndex)"
            :number="numberFor(leftIndex)"
            spine="left"
            :priority="leftIndex < 2"
          />
          <span class="album-book__turn album-book__turn--prev" aria-hidden="true">
            <Icon name="lucide:chevron-left" size="18" />
          </span>
        </div>
        <div
          class="album-book__base album-book__base--right"
          :class="{ 'album-book__base--disabled': flipping }"
          role="button"
          tabindex="0"
          :aria-label="
            total > 1 ? $t('misc.album.detail.bookNext') : $t('misc.album.detail.openPhoto')
          "
          @click="total > 1 ? turn(1) : openCurrent()"
          @keydown.enter.prevent="total > 1 ? turn(1) : openCurrent()"
          @keydown.space.prevent="total > 1 ? turn(1) : openCurrent()"
        >
          <AlbumBookPage
            v-if="rightPhoto"
            :photo="rightPhoto"
            :caption="captionFor(rightIndex)"
            :number="numberFor(rightIndex)"
            spine="right"
            :priority="rightIndex < 2"
          />
          <span v-if="total > 1" class="album-book__turn album-book__turn--next" aria-hidden="true">
            <Icon name="lucide:chevron-right" size="18" />
          </span>
        </div>
        <div
          v-if="flipping && frontPhoto && backPhoto"
          class="album-book__flip"
          :style="{ transform: `rotateY(${angle}deg)` }"
          @transitionend="finishFlip"
        >
          <div class="album-book__face album-book__face--front">
            <AlbumBookPage
              :photo="frontPhoto"
              :caption="captionFor(frontIndex)"
              :number="numberFor(frontIndex)"
              spine="right"
            />
          </div>
          <div class="album-book__face album-book__face--back">
            <AlbumBookPage
              :photo="backPhoto"
              :caption="captionFor(backIndex)"
              :number="numberFor(backIndex)"
              spine="left"
            />
          </div>
        </div>
        <span class="album-book__spine" aria-hidden="true" />
      </div>
    </div>
    <div class="album-book__controls">
      <button
        type="button"
        class="album-book__control"
        :disabled="flipping || total < 2"
        :aria-label="$t('misc.album.detail.bookPrevious')"
        @click="turn(-1)"
      >
        <Icon name="lucide:chevron-left" size="18" />
      </button>
      <div class="album-book__status" aria-live="polite">
        <strong>{{ currentPhoto?.caption || $t('misc.album.detail.bookUntitled') }}</strong>
        <span>{{ numberFor(current) }}</span>
      </div>
      <div class="album-book__actions">
        <button type="button" class="album-book__open" @click="openCurrent">
          <Icon name="lucide:maximize-2" size="15" />
          <span>{{ $t('misc.album.detail.openPhoto') }}</span>
        </button>
        <button
          type="button"
          class="album-book__control"
          :disabled="flipping || total < 2"
          :aria-label="$t('misc.album.detail.bookNext')"
          @click="turn(1)"
        >
          <Icon name="lucide:chevron-right" size="18" />
        </button>
      </div>
    </div>
    <p class="album-book__hint">
      {{ total < 2 ? $t('misc.album.detail.bookHintSingle') : $t('misc.album.detail.bookHint') }}
    </p>
  </section>
</template>
<script setup lang="ts">
import type { AlbumPhotoItem } from '~/features/album/types'

const props = defineProps<{ photos: AlbumPhotoItem[] }>()
const emit = defineEmits<{ open: [photo: AlbumPhotoItem] }>()
const nav = useAlbumBookNavigation(computed(() => props.photos.length))
const { total, current, flipping, angle, turn, finishFlip } = nav
const {
  leftIndex,
  leftPhoto,
  rightIndex,
  rightPhoto,
  frontIndex,
  frontPhoto,
  backIndex,
  backPhoto,
  currentPhoto,
  captionFor,
  numberFor,
} = useAlbumBookPages(computed(() => props.photos), nav)
function openCurrent() {
  const photo = currentPhoto.value
  if (photo) emit('open', photo)
}
</script>
<style scoped lang="scss">
.album-book {
  --book-crease: color-mix(in srgb, var(--text-main) 22%, transparent);
  display: grid;
  gap: 0.9rem;
  outline: none;
}
.album-book:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 4px;
  border-radius: 1rem;
}
.album-book__stage {
  perspective: 2400px;
}
.album-book__spread {
  position: relative;
  width: 100%;
  max-width: 52rem;
  margin-inline: auto;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface-3);
  box-shadow:
    0 22px 48px -26px rgb(0 0 0 / 45%),
    0 2px 0 rgb(255 255 255 / 4%) inset;
  transform: rotateX(3deg) rotateY(-1.5deg);
  transform-style: preserve-3d;
}
.album-book__base {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  overflow: hidden;
  cursor: var(--interaction-cursor, pointer);
  transition: filter var(--motion-fast, 0.18s) ease;
}
.album-book__base--left {
  left: 0;
  border-radius: 1rem 0 0 1rem;
}
.album-book__base--right {
  right: 0;
  border-radius: 0 1rem 1rem 0;
}
.album-book--single .album-book__base--right {
  left: 0;
  width: 100%;
  border-radius: 1rem;
}
.album-book__base--disabled {
  pointer-events: none;
}
.album-book__base:hover :deep(.album-book-page__media),
.album-book__base:focus-visible :deep(.album-book-page__media) {
  filter: brightness(1.06);
}
.album-book__base:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: -2px;
}
.album-book__turn {
  position: absolute;
  top: 50%;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: color-mix(in srgb, var(--surface-1) 78%, transparent);
  color: var(--text-main);
  opacity: 0;
  transform: translateY(-50%);
  transition: opacity var(--motion-fast, 0.18s) ease;
  backdrop-filter: blur(6px);
  pointer-events: none;
}
.album-book__turn--prev {
  left: 0.6rem;
}
.album-book__turn--next {
  right: 0.6rem;
}
.album-book__base:hover .album-book__turn,
.album-book__base:focus-visible .album-book__turn {
  opacity: 1;
}
.album-book__spine {
  position: absolute;
  top: 0.6%;
  bottom: 0.6%;
  left: 50%;
  z-index: 4;
  width: 1px;
  background: var(--book-crease);
  box-shadow:
    -1px 0 6px rgb(0 0 0 / 18%),
    1px 0 6px rgb(0 0 0 / 18%);
  pointer-events: none;
}
.album-book--single .album-book__spine {
  display: none;
}
.album-book__flip {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 5;
  width: 50%;
  height: 100%;
  transform-origin: left center;
  transform-style: preserve-3d;
  transition: transform 0.52s cubic-bezier(0.33, 1, 0.68, 1);
  will-change: transform;
}
.album-book__face {
  position: absolute;
  inset: 0;
  overflow: hidden;
  backface-visibility: hidden;
}
.album-book__face--front {
  border-radius: 0 1rem 1rem 0;
}
.album-book__face--back {
  border-radius: 1rem 0 0 1rem;
  transform: rotateY(180deg);
}
.album-book__controls {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.75rem;
  align-items: center;
  width: 100%;
  max-width: 52rem;
  margin-inline: auto;
}
.album-book__control,
.album-book__open {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: $radius-full;
  padding: 0 0.9rem;
  background: var(--surface-2);
  color: var(--text-muted);
  font: inherit;
  font-size: 0.8125rem;
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
}
.album-book__control:hover,
.album-book__open:hover {
  border-color: var(--accent);
  color: var(--text-main);
}
.album-book__control:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.album-book__control:focus-visible,
.album-book__open:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
.album-book__status {
  display: grid;
  gap: 0.15rem;
  min-width: 0;
  text-align: center;
}
.album-book__status strong {
  overflow: hidden;
  color: var(--text-main);
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.album-book__status span {
  color: var(--text-soft);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}
.album-book__actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
.album-book__hint {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.75rem;
  text-align: center;
}
@media (max-width: 640px) {
  .album-book__spread {
    aspect-ratio: 4 / 3;
    transform: none;
  }
  .album-book__open span {
    display: none;
  }
  .album-book__open {
    padding: 0 0.65rem;
  }
  .album-book__hint {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .album-book__flip,
  .album-book__base,
  .album-book__turn,
  .album-book__control,
  .album-book__open {
    transition: none;
  }
}
</style>
