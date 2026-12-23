<!-- @file AdminMomentMetaFields.vue @description 动态话题、地点、设备与心情：历史候选选择框与自由输入 -->
<template>
  <div class="moment-meta__field moment-meta__field--topics">
    <label :for="topicsInputId" class="moment-meta__label">{{ $t('admin-content.momentForm.topics') }}</label>
    <AdminOptionSelect
      :model-value="value.topics"
      :options="suggestions.topics"
      :input-label="$t('admin-content.momentForm.topicsAria')"
      :input-id="topicsInputId"
      :placeholder="$t('admin-content.momentForm.topicsPlaceholder')"
      :max="10"
      :maxlength="40"
      prefix="#"
      multiple
      :disabled="disabled"
      @update:model-value="updateTopics"
    />
  </div>
  <div class="moment-editor__row">
    <div class="moment-meta__field">
      <label :for="locationInputId" class="moment-meta__label">{{ $t('admin-content.momentForm.location') }}</label>
      <AdminOptionSelect
        :model-value="value.location"
        :options="suggestions.locations"
        :input-label="$t('admin-content.momentForm.location')"
        :input-id="locationInputId"
        :placeholder="$t('admin-content.momentForm.locationPlaceholder')"
        :maxlength="160"
        :disabled="disabled"
        @update:model-value="updateLocation"
      />
    </div>
    <div class="moment-meta__field">
      <label :for="deviceInputId" class="moment-meta__label">{{ $t('admin-content.momentForm.device') }}</label>
      <AdminOptionSelect
        :model-value="value.device"
        :options="suggestions.devices"
        :input-label="$t('admin-content.momentForm.device')"
        :input-id="deviceInputId"
        :placeholder="$t('admin-content.momentForm.devicePlaceholder')"
        :maxlength="80"
        :disabled="disabled"
        @update:model-value="updateDevice"
      />
    </div>
    <div class="moment-meta__field">
      <label :for="moodInputId" class="moment-meta__label">{{ $t('admin-content.momentForm.mood') }}</label>
      <AdminOptionSelect
        :model-value="value.mood"
        :options="suggestions.moods"
        :input-label="$t('admin-content.momentForm.mood')"
        :input-id="moodInputId"
        :placeholder="$t('admin-content.momentForm.moodPlaceholder')"
        :maxlength="80"
        :disabled="disabled"
        @update:model-value="updateMood"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import type { MomentEditable, MomentFieldSuggestions } from '~/features/moment/types'

defineProps<{
  value: Pick<MomentEditable, 'topics' | 'location' | 'device' | 'mood'>
  suggestions: MomentFieldSuggestions
  disabled?: boolean
}>()
const emit = defineEmits<{ change: [value: Partial<MomentEditable>] }>()

const MAX_TOPICS = 10
const uid = useId()
const topicsInputId = `moment-topics-${uid}`
const locationInputId = `moment-location-${uid}`
const deviceInputId = `moment-device-${uid}`
const moodInputId = `moment-mood-${uid}`

function change<K extends keyof MomentEditable>(key: K, value: MomentEditable[K]) {
  emit('change', { [key]: value })
}
function scalar(value: string | string[]) {
  return Array.isArray(value) ? (value[0] ?? '') : value
}
function updateTopics(value: string | string[]) {
  change('topics', (Array.isArray(value) ? value : [value]).slice(0, MAX_TOPICS))
}
function updateLocation(value: string | string[]) {
  change('location', scalar(value))
}
function updateDevice(value: string | string[]) {
  change('device', scalar(value))
}
function updateMood(value: string | string[]) {
  change('mood', scalar(value))
}
</script>
<style scoped lang="scss">
.moment-meta__field {
  display: grid;
  min-width: 0;
  gap: 0.4rem;
}
.moment-meta__field--topics {
  width: 100%;
}
.moment-meta__label {
  color: var(--text-muted);
}
.moment-editor__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}
.moment-editor__row > .moment-meta__field {
  flex: 1 1 180px;
}
</style>
